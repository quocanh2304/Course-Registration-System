import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ collection: 'LopHocPhan' })
export class LopHocPhan extends Document {
  @Prop({ required: true })
  ma_lop_hp: string;

  @Prop({ required: true })
  ma_mon: string;

  @Prop({ required: true })
  ten: string;

  @Prop({ required: false })
  giang_vien: string;

  @Prop({ required: false })
  phong: string;

  @Prop({ required: true, default: 30 })
  si_so_toi_da: number;

  @Prop({ required: true, default: 0 })
  si_so_hien_tai: number;

  @Prop({ required: true })
  hoc_ky: number;
}

export const LopHocPhanSchema = SchemaFactory.createForClass(LopHocPhan);
