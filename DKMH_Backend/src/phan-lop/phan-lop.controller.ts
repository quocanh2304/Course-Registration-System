import { Controller, Get, Post, Query } from '@nestjs/common';
import { PhanLopService } from './phan-lop.service';

@Controller('phan-lop')
export class PhanLopController {
  constructor(private readonly phanLopService: PhanLopService) {}

  // 🔹 API: GET danh sách lớp đã phân
  @Get()
  async getAll() {
    return this.phanLopService.danhSachPhanLop();
  }

  // 🔹 API: POST /phan-lop/tu-dong?hocKy=1
  @Post('tu-dong')
  async tuDong(@Query('hocKy') hocKy: number) {
    return this.phanLopService.tuDongPhanLop(Number(hocKy));
  }
}
