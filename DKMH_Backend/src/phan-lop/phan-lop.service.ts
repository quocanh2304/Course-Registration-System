/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { PhanLop } from './phan-lop.schema';
import { LopHocPhan } from '../lop-hoc-phan/lop-hoc-phan.schema';
import { DangKyMonHoc } from '../registration/dangkymonhoc.schema';

@Injectable()
export class PhanLopService {
  constructor(
    @InjectModel(PhanLop.name) private phanLopModel: Model<PhanLop>,
    @InjectModel(LopHocPhan.name) private lopHocPhanModel: Model<LopHocPhan>,
    @InjectModel(DangKyMonHoc.name) private dangKyMonHocModel: Model<DangKyMonHoc>,
  ) {}

  // 🔹 Hàm tự động chia lớp dựa vào đăng ký môn học
  async tuDongPhanLop(hocKy: number) {
    // Lấy danh sách tất cả đăng ký của học kỳ
    const danhSachDK = await this.dangKyMonHocModel.find({ hoc_ky: hocKy });

    if (!danhSachDK.length) {
      return { success: false, message: 'Không có đăng ký nào trong học kỳ này' };
    }

    // Gom nhóm sinh viên theo môn học
    const nhomTheoMon: Record<string, string[]> = {};
    danhSachDK.forEach((dk) => {
      if (!nhomTheoMon[dk.ma_mon]) nhomTheoMon[dk.ma_mon] = [];
      nhomTheoMon[dk.ma_mon].push(dk.ma_sv);
    });

    const ketQua: any[] = [];

    // Duyệt từng môn học để chia lớp
    for (const ma_mon in nhomTheoMon) {
      const sinhVienMon = nhomTheoMon[ma_mon];
      const lopHocPhan = await this.lopHocPhanModel.findOne({ ma_mon });

      if (!lopHocPhan) {
        continue; // bỏ qua nếu chưa có lớp học phần mẫu
      }

      const siSoToiDa = lopHocPhan.si_so_toi_da || 30;
      const tongSV = sinhVienMon.length;
      const soLop = Math.ceil(tongSV / siSoToiDa);

      for (let i = 0; i < soLop; i++) {
        const start = i * siSoToiDa;
        const end = start + siSoToiDa;
        const danhSachLop = sinhVienMon.slice(start, end);

        const ma_lop_hp = `${ma_mon}_L${i + 1}`;

        const phanLop = new this.phanLopModel({
          ma_lop_hp,
          ma_mon,
          giang_vien: lopHocPhan.giang_vien,
          phong: lopHocPhan.phong,
          hoc_ky: hocKy,
          si_so_toi_da: siSoToiDa,
          si_so_hien_tai: danhSachLop.length,
          danh_sach_sinh_vien: danhSachLop,
        });

        await phanLop.save();
        ketQua.push(phanLop);
      }
    }

    return { success: true, message: 'Phân lớp tự động thành công', data: ketQua };
  }

  async danhSachPhanLop() {
    return this.phanLopModel.find();
  }
}
