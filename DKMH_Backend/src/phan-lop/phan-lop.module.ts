/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PhanLop, PhanLopSchema } from './phan-lop.schema';
import { PhanLopService } from './phan-lop.service';
import { PhanLopController } from './phan-lop.controller';
import { LopHocPhan, LopHocPhanSchema } from '../lop-hoc-phan/lop-hoc-phan.schema';
import { DangKyMonHoc, DangKyMonHocSchema } from '../registration/dangkymonhoc.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: PhanLop.name, schema: PhanLopSchema },
      { name: LopHocPhan.name, schema: LopHocPhanSchema },
      { name: DangKyMonHoc.name, schema: DangKyMonHocSchema },
    ]),
  ],
  controllers: [PhanLopController],
  providers: [PhanLopService],
})
export class PhanLopModule {}
