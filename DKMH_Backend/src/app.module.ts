/* eslint-disable no-irregular-whitespace */
/* eslint-disable prettier/prettier */
// src/app.module.ts
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { UserModule } from './user/user.module';
import { DepartmentModule } from './department/department.module';
import { SubjectModule } from './subject/subject.module';
import { RegistrationModule } from './registration/registration.module';
import { LopHocPhanModule } from './lop-hoc-phan/lop-hoc-phan.module';
import { PhanLopModule } from './phan-lop/phan-lop.module';
import { LichHocModule } from './lich-hoc/lich-hoc.module';
import { NhatKyHeThongModule } from './NhatKyHeThong/nhatkyhethong.module';
@Module({
  imports: [
    MongooseModule.forRoot(
      'mongodb+srv://quocanh:123456789%40!WD@cluster0.nwg10rn.mongodb.net/DangKyMonHocDB?retryWrites=true&w=majority&appName=Cluster0',
    ),
    UserModule,
    DepartmentModule,
    SubjectModule,
    RegistrationModule,
    LopHocPhanModule,
    PhanLopModule,
    LichHocModule,
    NhatKyHeThongModule
  ],
})
export class AppModule {}
