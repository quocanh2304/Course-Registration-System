/* eslint-disable @typescript-eslint/no-unsafe-argument */
import { Controller, Get, Post, Body, Param, Patch } from '@nestjs/common';
import { LopHocPhanService } from './lop-hoc-phan.service';

@Controller('lop-hoc-phan')
export class LopHocPhanController {
  constructor(private readonly lopService: LopHocPhanService) {}

  @Get()
  async getAll() {
    return this.lopService.findAll();
  }

  @Get(':ma_mon')
  async getByMon(@Param('ma_mon') ma_mon: string) {
    return this.lopService.findByMon(ma_mon);
  }

  @Post()
  async create(@Body() body: any) {
    return this.lopService.create(body);
  }

  @Patch('tang/:ma_lop_hp')
  async tangSiSo(@Param('ma_lop_hp') ma_lop_hp: string) {
    return this.lopService.tangSiSo(ma_lop_hp);
  }

  @Patch('giam/:ma_lop_hp')
  async giamSiSo(@Param('ma_lop_hp') ma_lop_hp: string) {
    return this.lopService.giamSiSo(ma_lop_hp);
  }
}
