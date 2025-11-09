/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { LopHocPhan, LopHocPhanSchema } from './lop-hoc-phan.schema';
import { LopHocPhanService } from './lop-hoc-phan.service';
import { LopHocPhanController } from './lop-hoc-phan.controller';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: LopHocPhan.name, schema: LopHocPhanSchema }]),
  ],
  controllers: [LopHocPhanController],
  providers: [LopHocPhanService],
  exports: [LopHocPhanService],
})
export class LopHocPhanModule {}
