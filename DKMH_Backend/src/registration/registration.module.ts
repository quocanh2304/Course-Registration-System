import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { RegistrationService } from './registration.service';
import { RegistrationController } from './registration.controller';
import { DangKyMonHoc, DangKyMonHocSchema } from './dangkymonhoc.schema';
import { MonHocDaDangKy, MonHocDaDangKySchema } from './monhocdadangky.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: DangKyMonHoc.name, schema: DangKyMonHocSchema },
      { name: MonHocDaDangKy.name, schema: MonHocDaDangKySchema },
    ]),
  ],
  providers: [RegistrationService],
  controllers: [RegistrationController],
})
export class RegistrationModule {}
