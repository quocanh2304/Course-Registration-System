/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { LopHocPhan } from './lop-hoc-phan.schema';

@Injectable()
export class LopHocPhanService {
  constructor(
    @InjectModel(LopHocPhan.name)
    private readonly lopHocPhanModel: Model<LopHocPhan>,
  ) {}

  // 📌 Lấy danh sách tất cả lớp học phần
  async findAll() {
    return this.lopHocPhanModel.find().lean();
  }

  // 📌 Tìm lớp học phần theo mã môn
  async findByMon(ma_mon: string) {
    return this.lopHocPhanModel.find({ ma_mon }).lean();
  }

  // 📌 Tạo lớp học phần mới
  async create(data: LopHocPhan) {
    const exist = await this.lopHocPhanModel.findOne({ ma_lop_hp: data.ma_lop_hp });
    if (exist) {
      return { success: false, message: 'Lớp học phần đã tồn tại!' };
    }
    const created = new this.lopHocPhanModel(data);
    await created.save();
    return { success: true, data: created };
  }

  // 📌 Cập nhật sĩ số khi có sinh viên đăng ký
  async tangSiSo(ma_lop_hp: string) {
    const lop = await this.lopHocPhanModel.findOne({ ma_lop_hp });
    if (!lop) {
      return { success: false, message: 'Không tìm thấy lớp học phần' };
    }

    if (lop.si_so_hien_tai >= lop.si_so_toi_da) {
      return { success: false, message: 'Lớp đã đủ sĩ số' };
    }

    lop.si_so_hien_tai += 1;
    await lop.save();
    return { success: true, message: 'Đã cập nhật sĩ số', data: lop };
  }

  // 📌 Giảm sĩ số khi hủy đăng ký
  async giamSiSo(ma_lop_hp: string) {
    const lop = await this.lopHocPhanModel.findOne({ ma_lop_hp });
    if (!lop) return { success: false, message: 'Không tìm thấy lớp học phần' };

    if (lop.si_so_hien_tai > 0) {
      lop.si_so_hien_tai -= 1;
      await lop.save();
    }
    return { success: true, message: 'Đã giảm sĩ số', data: lop };
  }
}
