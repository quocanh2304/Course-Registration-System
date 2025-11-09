/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unsafe-argument */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Controller, Get, Post, Body, Param, Query } from '@nestjs/common';
import { RegistrationService } from './registration.service';

@Controller('registration')
export class RegistrationController {
  constructor(private readonly service: RegistrationService) {}

  /** 🟢 Lấy danh sách đã đăng ký */
  @Get('completed/:ma_sv')
  async completed(@Param('ma_sv') ma_sv: string) {
    return this.service.getCompleted(ma_sv);
  }

  /** 🟢 Lấy danh sách đang đăng ký */
  @Get('pending/:ma_sv')
  async pending(@Param('ma_sv') ma_sv: string) {
    return this.service.getPending(ma_sv);
  }

  /** 🟢 Đăng ký môn học mới */
  @Post('register')
  async register(@Body() body: any) {
    const { ma_sv, hoc_ky, ma_mon, ma_lop_hp, ten_mon } = body;
    return this.service.registerCourse(ma_sv, hoc_ky, ma_mon, ma_lop_hp, ten_mon);
  }

  /** 🟢 Xác nhận đăng ký */
  @Post('confirm')
  async confirm(@Body() body: any) {
    const { ma_sv, ma_mon } = body;
    return this.service.confirmRegistration(ma_sv, ma_mon);
  }

  /** 🟢 Hủy đăng ký */
  @Post('cancel')
  async cancel(@Body() body: any) {
    const { ma_sv, ma_mon } = body;
    return this.service.cancelRegistration(ma_sv, ma_mon);
  }
  
}
