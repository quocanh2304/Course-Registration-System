import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type DangKyMonHocDocument = DangKyMonHoc & Document;

@Schema({ collection: 'DangKyMonHoc' })
export class DangKyMonHoc {
  @Prop({ required: true }) _id: string; // ví dụ: "2001224003_LHP_QTKD019"
  @Prop({ required: true }) ma_sv: string;
  @Prop({ required: true }) hoc_ky: number;
  @Prop({ required: true }) ma_mon: string;
  @Prop({ required: true }) ma_lop_hp: string;
  @Prop({ required: true }) trang_thai: string;
  @Prop({ default: () => new Date() }) thoi_gian: Date;
}

export const DangKyMonHocSchema = SchemaFactory.createForClass(DangKyMonHoc);
