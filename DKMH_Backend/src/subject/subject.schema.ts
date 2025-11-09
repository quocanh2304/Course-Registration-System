/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable prettier/prettier */
// DKMH_Backend/src/subject/subject.schema.ts
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

// Định nghĩa lại cấu trúc HocPhan và ChuyenNganh như đã làm ở Department Schema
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

@Schema()
class ChuyenNganh {
    @Prop() ma_chuyen_nganh: string;
    @Prop() ten_chuyen_nganh: string;
    @Prop({ type: [HocPhanSchema] }) hoc_phan: HocPhan[];
}
const ChuyenNganhSchema = SchemaFactory.createForClass(ChuyenNganh);

// Schema chính cho việc lấy dữ liệu Môn học từ cntt_db
@Schema({ collection: 'cntt_db' }) // 👈 Trỏ đến collection cntt_db
export class SubjectProgram extends Document {
    declare public _id: Types.ObjectId | number;

    @Prop({ type: Object })
    nganh: {
        ma_nganh: string;
        ten_nganh: string;
        chuyen_nganh: ChuyenNganh[];
    };
}

export const SubjectProgramSchema = SchemaFactory.createForClass(SubjectProgram);