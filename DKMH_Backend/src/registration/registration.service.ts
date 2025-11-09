/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { DangKyMonHoc, DangKyMonHocDocument } from './dangkymonhoc.schema';
import { MonHocDaDangKy, MonHocDaDangKyDocument } from './monhocdadangky.schema';

@Injectable()
export class RegistrationService {
  constructor(
    @InjectModel(DangKyMonHoc.name)
    private dkModel: Model<DangKyMonHocDocument>,
    @InjectModel(MonHocDaDangKy.name)
    private dadkModel: Model<MonHocDaDangKyDocument>,
  ) {}

  /** 🔹 Lấy danh sách môn đã đăng ký (hoàn tất) */
  async getCompleted(ma_sv: string) {
    return this.dadkModel.find({ ma_sv }).lean();
  }

  /** 🔹 Lấy danh sách môn đang đăng ký */
  async getPending(ma_sv: string) {
    return this.dkModel.find({ ma_sv, trang_thai: 'Đã đăng ký' }).lean();
  }

  /** 🔹 Đăng ký môn mới */
  async registerCourse(ma_sv: string, hoc_ky: number, ma_mon: string, ma_lop_hp: string, ten_mon: string) {
    const id = `${ma_sv}_${ma_lop_hp}`;

    // Kiểm tra trùng đăng ký
    const exists = await this.dkModel.findOne({ _id: id });
    if (exists) return { success: false, message: 'Sinh viên đã đăng ký môn này!' };

    // Tạo bản ghi đăng ký mới
    const newDK = await this.dkModel.create({
      _id: id,
      ma_sv,
      hoc_ky,
      ma_mon,
      ma_lop_hp,
      trang_thai: 'Đã đăng ký',
      thoi_gian: new Date(),
    });

    return { success: true, data: newDK };
  }

  /** 🔹 Xác nhận đăng ký (chuyển sang MonHocDaDangKy) */
  async confirmRegistration(ma_sv: string, ma_mon: string) {
    const dk = await this.dkModel.findOne({ ma_sv, ma_mon });
    if (!dk) return { success: false, message: 'Không tìm thấy đăng ký!' };

    const newRecord = {
      _id: `DK${Date.now()}`,
      ma_dk: `DK${Date.now()}`,
      ma_sv: dk.ma_sv,
      ma_mon: dk.ma_mon,
      ma_lop_hp: dk.ma_lop_hp,
      ten_mon: dk.ma_mon, // nếu muốn, thay bằng lookup môn học thật
      hoc_ky: dk.hoc_ky,
      trang_thai: 'Hoàn tất đăng ký',
    };

    await this.dadkModel.create(newRecord);
    await this.dkModel.deleteOne({ _id: dk._id }); // xoá khỏi tạm thời

    return { success: true, data: newRecord };
  }

  /** 🔹 Hủy đăng ký */
  async cancelRegistration(ma_sv: string, ma_mon: string) {
    const dk = await this.dkModel.findOne({ ma_sv, ma_mon });
    if (!dk) return { success: false, message: 'Không tìm thấy đăng ký' };

    await this.dkModel.updateOne({ _id: dk._id }, { trang_thai: 'Đã hủy' });
    return { success: true };
  }
}
