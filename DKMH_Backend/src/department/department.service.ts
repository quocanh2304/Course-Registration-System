/* eslint-disable @typescript-eslint/no-unsafe-argument */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable prettier/prettier */
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Department } from './department.schema';

@Injectable()
export class DepartmentService {
  constructor(@InjectModel(Department.name) private departmentModel: Model<Department>) {}

  // ✅ Lấy danh sách tất cả Chương trình Đào tạo (ví dụ: CNTT, QTKD)
  async findAllPrograms() {
    const programs = await this.departmentModel.find({}, {
      'nganh.ma_nganh': 1,
      'nganh.ten_nganh': 1,
      'nganh.khoa_quan_ly': 1,
      'nganh.tong_tin_chi': 1,
      'nganh.chuyen_nganh': 1,
    });

    return programs.map(p => ({
      _id: p._id,
      ma_nganh: p.nganh.ma_nganh,
      ten_nganh: p.nganh.ten_nganh,
      khoa_quan_ly: p.nganh.khoa_quan_ly,
      tong_tin_chi: p.nganh.tong_tin_chi,
      so_chuyen_nganh: p.nganh.chuyen_nganh.length,
      danh_sach_chuyen_nganh: p.nganh.chuyen_nganh.map(cn => cn.ten_chuyen_nganh).join(', '),
    }));
  }

  // ✅ CREATE
  async createProgram(createProgramData: any): Promise<Department> {
    const newProgram = new this.departmentModel(createProgramData);
    return newProgram.save();
  }

  // ✅ READ BY ID
  async findProgramById(id: number): Promise<Department> {
    const program = await this.departmentModel.findById(id).exec();
    if (!program) throw new NotFoundException(`Chương trình đào tạo với ID ${id} không tồn tại.`);
    return program;
  }

  // ✅ UPDATE
  async updateProgram(id: number, updateData: any): Promise<Department> {
    const updatedProgram = await this.departmentModel
      .findByIdAndUpdate(id, updateData, { new: true })
      .exec();
    if (!updatedProgram) throw new NotFoundException(`Chương trình đào tạo với ID ${id} không tồn tại.`);
    return updatedProgram;
  }

  // ✅ DELETE
  async deleteProgram(id: number): Promise<void> {
    const result = await this.departmentModel.deleteOne({ _id: id }).exec();
    if (result.deletedCount === 0)
      throw new NotFoundException(`Chương trình đào tạo với ID ${id} không tồn tại.`);
  }

  // 🟢 LẤY CHƯƠNG TRÌNH KHUNG THEO NGÀNH / CHUYÊN NGÀNH
  async findProgramByMajor(ma_nganh: string, ma_chuyen_nganh: string) {
    const program = await this.departmentModel.findOne({ 'nganh.ma_nganh': ma_nganh }).lean();
    if (!program) throw new NotFoundException('Không tìm thấy ngành');

    const chuyenNganh = program.nganh.chuyen_nganh.find(
      (cn) => cn.ma_chuyen_nganh === ma_chuyen_nganh,
    );

    if (!chuyenNganh)
      throw new NotFoundException('Không tìm thấy chuyên ngành');

    return chuyenNganh.hoc_phan;
  }

  // 🟢 LẤY CHƯƠNG TRÌNH KHUNG THEO HỌC KỲ
  async findProgramGroupedBySemester(ma_nganh: string, ma_chuyen_nganh: string) {
    const hocPhanList = await this.findProgramByMajor(ma_nganh, ma_chuyen_nganh);

    const grouped = hocPhanList.reduce((acc, hp) => {
      if (!acc[hp.hoc_ky]) acc[hp.hoc_ky] = [];
      acc[hp.hoc_ky].push(hp);
      return acc;
    }, {});

    return Object.keys(grouped).map((hk) => ({
      hocKy: Number(hk),
      hocPhan: grouped[hk],
    }));
  }
}
