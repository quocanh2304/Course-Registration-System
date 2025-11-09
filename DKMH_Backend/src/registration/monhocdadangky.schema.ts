/* eslint-disable prettier/prettier */
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type MonHocDaDangKyDocument = MonHocDaDangKy & Document;

@Schema({ collection: 'MonHocDaDangKy' })
export class MonHocDaDangKy {
  @Prop({ required: true }) _id: string;
  @Prop({ required: true }) ma_dk: string;
  @Prop({ required: true }) ma_sv: string;
  @Prop({ required: true }) ma_mon: string;
  @Prop({ required: true }) ma_lop_hp: string;
  @Prop({ required: true }) ten_mon: string;
  @Prop({ required: true }) hoc_ky: number;
  @Prop({ required: true }) trang_thai: string;
}

export const MonHocDaDangKySchema = SchemaFactory.createForClass(MonHocDaDangKy);
