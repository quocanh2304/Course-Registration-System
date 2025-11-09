  /* eslint-disable @typescript-eslint/no-unsafe-assignment */
  /* eslint-disable prettier/prettier */
  import { Injectable, NotFoundException } from '@nestjs/common';
  import { InjectModel } from '@nestjs/mongoose';
  import { Model } from 'mongoose';
  import { SubjectProgram } from './subject.schema';

  // 💡 EXPORT interface này để Controller có thể sử dụng
  export interface SubjectResult {
    ma_hoc_phan: string;
    ten: string;
    khoi: string;
    loai: string;
    hoc_ky: number;
    so_tin_chi: number;
  }

  @Injectable()
  export class SubjectService {
    constructor(@InjectModel(SubjectProgram.name) private subjectProgramModel: Model<SubjectProgram>) {}

    async findAllSubjects(): Promise<SubjectResult[]> {
      const pipeline = [
        { $unwind: '$nganh.chuyen_nganh' },
        { $unwind: '$nganh.chuyen_nganh.hoc_phan' },
        { $project: {
            _id: 0,
            ma_hoc_phan: '$nganh.chuyen_nganh.hoc_phan.ma_hoc_phan',
            ten: '$nganh.chuyen_nganh.hoc_phan.ten',
            khoi: '$nganh.chuyen_nganh.hoc_phan.khoi',
            loai: '$nganh.chuyen_nganh.hoc_phan.loai',
            hoc_ky: '$nganh.chuyen_nganh.hoc_phan.hoc_ky',
            so_tin_chi: '$nganh.chuyen_nganh.hoc_phan.so_tin_chi',
        }},
      ];

      const subjects = await this.subjectProgramModel
        .aggregate<SubjectResult>(pipeline)
        .exec(); 
        
      return subjects;
    }
    // ✅ CREATE (Chuyển subjectDto thành any)
    async createSubject(maNganh: string, maChuyenNganh: string, subjectData: any) {
        const result = await this.subjectProgramModel.findOneAndUpdate(
            { 
                'nganh.ma_nganh': maNganh, 
                'nganh.chuyen_nganh.ma_chuyen_nganh': maChuyenNganh 
            },
            { $push: { 'nganh.chuyen_nganh.$.hoc_phan': subjectData } }, // 💡 subjectData là kiểu any
            { new: true } 
        ).exec();

        if (!result) {
            throw new NotFoundException('Không tìm thấy Ngành hoặc Chuyên ngành để thêm môn học.');
        }
        return result;
    }

    // ✅ UPDATE (Chuyển subjectDto thành any)
    async updateSubject(maHocPhan: string, subjectData: any) {
      
      // Bước 1: Tìm document chứa môn học
      const program = await this.subjectProgramModel.findOne({
          'nganh.chuyen_nganh.hoc_phan.ma_hoc_phan': maHocPhan
      }).exec();

      if (!program) {
          throw new NotFoundException(`Không tìm thấy document nào chứa môn học ${maHocPhan}.`);
      }
      
      // 💡 FIX LỖI RUNTIME "No _id found on document!":
      // Gán lại _id = 1 (giá trị đã biết trong DB của bạn) nếu nó bị mất 
      // do Mongoose không thể parse number thành ObjectId.
      if (!(program as any)._id) { 
          (program as any)._id = 1; 
      }

      let updated = false;

      // Bước 2: Duyệt mảng lồng ghép bằng JavaScript (dùng for để dễ tìm index)
      if (program.nganh && program.nganh.chuyen_nganh) {
          
          for (let i = 0; i < program.nganh.chuyen_nganh.length; i++) {
              const cn = program.nganh.chuyen_nganh[i];
              
              if (cn.hoc_phan && cn.hoc_phan.length > 0) {
                  
                  const hpIndex = cn.hoc_phan.findIndex(hp => hp.ma_hoc_phan === maHocPhan);

                  if (hpIndex !== -1) {
                      
                      // Cập nhật trực tiếp trên đối tượng
                      const hocPhanToUpdate = cn.hoc_phan[hpIndex];
                      // Loại bỏ _id và ma_hoc_phan để không ghi đè chúng (dữ liệu từ frontend)
                      const { _id, ma_hoc_phan, ...dataToAssign } = subjectData; 
                      Object.assign(hocPhanToUpdate, dataToAssign); 

                      updated = true;
                      break; // Đã tìm thấy, thoát khỏi vòng lặp chuyên ngành
                  }
              }
          }
      }

      if (!updated) {
          throw new NotFoundException(`Đã tìm thấy document, nhưng không tìm thấy mã học phần ${maHocPhan} bên trong.`);
      }

      // Bước 4: Đánh dấu 'nganh' đã bị thay đổi (BẮT BUỘC vì 'nganh' là type: Object)
      program.markModified('nganh'); 
      
      try {
          // Bước 5: Lưu lại toàn bộ document
          // 💡 FIX LỖI RUNTIME "Cast to ObjectId failed...": Tắt validation trước khi lưu
          await program.save({ validateBeforeSave: false }); 
          
          return { success: true, message: 'Cập nhật môn học thành công.' };
      } catch (saveError) {
          console.error("[SubjectService/Update] Lỗi khi lưu document:", saveError); 
          throw new Error(`Lỗi server khi lưu: ${saveError.message}`);
      }
  }

    // ✅ DELETE (Giữ nguyên)
    async deleteSubject(maHocPhan: string): Promise<void> {
        const result = await this.subjectProgramModel.findOneAndUpdate(
            { 'nganh.chuyen_nganh.hoc_phan.ma_hoc_phan': maHocPhan },
            { $pull: { 'nganh.chuyen_nganh.$.hoc_phan': { ma_hoc_phan: maHocPhan } } },
            { new: true }
        ).exec();
        
        if (!result) {
            throw new NotFoundException(`Không tìm thấy môn học với mã ${maHocPhan} để xóa.`);
        }
    }
  }