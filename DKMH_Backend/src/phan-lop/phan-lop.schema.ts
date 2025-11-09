import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ collection: 'PhanLop' })
export class PhanLop extends Document {
  @Prop({ required: true })
  ma_lop_hp: string;

  @Prop({ required: true })
  ma_mon: string;

  @Prop({ required: true })
  ten: string;

  @Prop({ required: true })
  giang_vien: string;

  @Prop({ required: true })
  phong: string;

  @Prop({ required: true })
  hoc_ky: number;

  @Prop({ required: true })
  si_so_toi_da: number;

  @Prop({ required: true, default: 0 })
  si_so_hien_tai: number;

  @Prop({ type: [String], default: [] })
  danh_sach_sinh_vien: string[];
}

export const PhanLopSchema = SchemaFactory.createForClass(PhanLop);
