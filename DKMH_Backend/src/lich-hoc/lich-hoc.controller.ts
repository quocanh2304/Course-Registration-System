/* eslint-disable @typescript-eslint/no-unsafe-argument */
import { Controller, Post, Body, Get, Query } from '@nestjs/common';
import { LichHocService } from './lich-hoc.service';

@Controller('lich-hoc')
export class LichHocController {
  constructor(private readonly lichHocService: LichHocService) {}

  // 🔹 Gán giảng viên cho lớp học phần
  @Post('gan-giang-vien')
  async ganGiangVien(@Body() body) {
    return this.lichHocService.ganGiangVien(body);
  }

  // 🔹 Xem thời khóa biểu cá nhân
  @Get('ca-nhan')
  async lichCaNhan(@Query('ma') ma: string) {
    return this.lichHocService.lichCaNhan(ma);
  }
}
