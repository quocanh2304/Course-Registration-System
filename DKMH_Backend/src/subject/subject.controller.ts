/* eslint-disable prettier/prettier */
// DKMH_Backend/src/subject/subject.controller.ts
import { Controller, Get, Post, Put, Delete, Query, Param, Body, BadRequestException } from '@nestjs/common';
import { SubjectService, SubjectResult } from './subject.service'; // 💡 IMPORT SubjectResult từ service

interface ResponseData {
    success: boolean;
    message: string;
    // 💡 Sử dụng SubjectResult đã được export từ Service
    data: SubjectResult[]; 
}

@Controller('subjects') // Route: /subjects
export class SubjectController {
  constructor(private readonly subjectService: SubjectService) {}

  @Get()
  async getAllSubjects(): Promise<ResponseData> { // Khai báo rõ ràng kiểu trả về Promise<ResponseData>
    const subjects = await this.subjectService.findAllSubjects();
    
    return { 
        success: true, 
        message: 'Lấy danh sách Môn học thành công', 
        data: subjects 
    };
  }
  @Post()
    async createSubject(
        @Query('maNganh') maNganh: string,
        @Query('maChuyenNganh') maChuyenNganh: string,
        @Body() subjectData: any // 💡 Thay thế DTO bằng 'any'
    ) {
        if (!maNganh || !maChuyenNganh) {
             throw new BadRequestException('Phải cung cấp maNganh và maChuyenNganh.');
        }
        const result = await this.subjectService.createSubject(maNganh, maChuyenNganh, subjectData);
        return { success: true, message: 'Thêm môn học thành công.', data: result };
    }

    // ✅ UPDATE
    @Put(':maHocPhan')
    async updateSubject(@Param('maHocPhan') maHocPhan: string, @Body() subjectData: any) { // 💡 Thay thế DTO bằng 'any'
        const result = await this.subjectService.updateSubject(maHocPhan, subjectData);
        return { success: true, message: 'Cập nhật môn học thành công.', data: result };
    }

    // ✅ DELETE (Không cần thay đổi)
    @Delete(':maHocPhan')
    async deleteSubject(@Param('maHocPhan') maHocPhan: string) {
        await this.subjectService.deleteSubject(maHocPhan);
        return { success: true, message: `Xóa môn học ${maHocPhan} thành công.` };
    }
}