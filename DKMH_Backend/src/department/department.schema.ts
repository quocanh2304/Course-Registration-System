/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unused-vars */
// DKMH_Backend/src/department/department.schema.ts
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

// 1. Định nghĩa Sub-Schema cho Học phần (chỉ để nhúng vào Program)
@Schema()
class HocPhan {
  @Prop() ma_hoc_phan: string;
  @Prop() ten: string;
  @Prop() khoi: string;
  @Prop() loai: string;
  @Prop() hoc_ky: number;
  @Prop() so_tin_chi: number;
}
const HocPhanSchema = SchemaFactory.createForClass(HocPhan);

// 2. Định nghĩa Sub-Schema cho Chuyên ngành
@Schema()
class ChuyenNganh {
  @Prop() ma_chuyen_nganh: string;
  @Prop() ten_chuyen_nganh: string;
  @Prop({ type: [HocPhanSchema] }) hoc_phan: HocPhan[];
}
const ChuyenNganhSchema = SchemaFactory.createForClass(ChuyenNganh);

// 3. Schema chính: Chương trình Đào tạo (Department/Program)
@Schema({ collection: 'cntt_db' }) // 👈 Trỏ đến collection cntt_db
export class Department extends Document {
  @Prop()
  declare _id: number;

  @Prop()
  ten_he_thong: string;

  @Prop({ type: Object })
  nganh: {
    ma_nganh: string;
    ten_nganh: string;
    khoa_quan_ly: string;
    tong_tin_chi: number;
    chuyen_nganh: ChuyenNganh[];
    hoc_phan_chung_ref: string[];
    hoc_ky_ref: string[];
  };
}

export const DepartmentSchema = SchemaFactory.createForClass(Department);