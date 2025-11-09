/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { LichHoc } from './lich-hoc.schema';
import { PhanLop } from '../phan-lop/phan-lop.schema';
import { User } from '../user/user.schema';

@Injectable()
export class LichHocService {
  constructor(
    @InjectModel(LichHoc.name) private lichHocModel: Model<LichHoc>,
    @InjectModel(PhanLop.name) private phanLopModel: Model<PhanLop>,
    @InjectModel(User.name) private userModel: Model<User>,
  ) {}

  // 🔹 Gán giảng viên, phòng học, ca học cho lớp học phần
  async ganGiangVien(data: {
    ma_lop_hp: string;
    giang_vien: string;
    phong: string;
    thu: number;
    ca_hoc: string;
    hoc_ky: number;
  }) {
    const { ma_lop_hp, giang_vien, phong, thu, ca_hoc, hoc_ky } = data;

    // Kiểm tra lớp học phần tồn tại
    const lop = await this.phanLopModel.findOne({ ma_lop_hp });
    if (!lop) {
      return { success: false, message: 'Không tìm thấy lớp học phần!' };
    }

    // Kiểm tra giảng viên hợp lệ
    const gv = await this.userModel.findOne({ _id: giang_vien, loai: 'Giảng viên' });
    if (!gv) {
      return { success: false, message: 'Giảng viên không hợp lệ!' };
    }

    // Kiểm tra trùng lịch
    const trungLich = await this.lichHocModel.findOne({ giang_vien, thu, ca_hoc });
    if (trungLich) {
      return { success: false, message: 'Giảng viên bị trùng lịch dạy!' };
    }

    // Tạo mới lịch học
    const lich = new this.lichHocModel({
      ma_lop_hp,
      ma_mon: lop.ma_mon,
      ten_mon: lop.ten,
      giang_vien,
      phong,
      thu,
      ca_hoc,
      hoc_ky,
    });

    await lich.save();
    return { success: true, message: 'Phân công giảng viên thành công!', data: lich };
  }

  // 🔹 Lấy thời khóa biểu của 1 người (sinh viên hoặc giảng viên)
  async lichCaNhan(ma_nguoi_dung: string) {
    const user = await this.userModel.findById(ma_nguoi_dung);
    if (!user) return { success: false, message: 'Không tìm thấy người dùng!' };

    if (user.loai === 'Giảng viên') {
      const lich = await this.lichHocModel.find({ giang_vien: ma_nguoi_dung });
      return { success: true, data: lich };
    }

    if (user.loai === 'Sinh viên') {
      const phanLop = await this.phanLopModel.find({ danh_sach_sinh_vien: ma_nguoi_dung });
      const maLop = phanLop.map((l) => l.ma_lop_hp);
      const lich = await this.lichHocModel.find({ ma_lop_hp: { $in: maLop } });
      return { success: true, data: lich };
    }

    return { success: false, message: 'Loại người dùng không hợp lệ!' };
  }
}
