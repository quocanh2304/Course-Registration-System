import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ collection: 'LichHoc' })
export class LichHoc extends Document {
  @Prop({ required: true })
  ma_lop_hp: string; // Lớp học phần

  @Prop({ required: true })
  ma_mon: string;

  @Prop({ required: true })
  ten_mon: string;

  @Prop({ required: true })
  giang_vien: string; // Mã giảng viên

  @Prop({ required: true })
  phong: string;

  @Prop({ required: true })
  thu: number; // Thứ trong tuần (2-7)

  @Prop({ required: true })
  ca_hoc: string; // Ví dụ: "Ca 1 (7:00 - 9:00)"

  @Prop({ required: true })
  hoc_ky: number;
}

export const LichHocSchema = SchemaFactory.createForClass(LichHoc);
