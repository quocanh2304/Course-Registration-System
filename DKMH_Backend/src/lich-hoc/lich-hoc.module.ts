/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { LichHoc, LichHocSchema } from './lich-hoc.schema';
import { LichHocService } from './lich-hoc.service';
import { LichHocController } from './lich-hoc.controller';
import { PhanLop, PhanLopSchema } from '../phan-lop/phan-lop.schema';
import { LopHocPhan, LopHocPhanSchema } from '../lop-hoc-phan/lop-hoc-phan.schema';
import { User, UserSchema } from '../user/user.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: LichHoc.name, schema: LichHocSchema },
      { name: PhanLop.name, schema: PhanLopSchema },
      { name: LopHocPhan.name, schema: LopHocPhanSchema },
      { name: User.name, schema: UserSchema },
    ]),
  ],
  controllers: [LichHocController],
  providers: [LichHocService],
})
export class LichHocModule {}
