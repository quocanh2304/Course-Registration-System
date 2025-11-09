/* eslint-disable prettier/prettier */
import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { DepartmentService } from './department.service';

@Controller('departments') // Route: /departments
export class DepartmentController {
  constructor(private readonly departmentService: DepartmentService) {}

  @Get()
  async getAllPrograms() {
    const programs = await this.departmentService.findAllPrograms();
    return { 
        success: true, 
        message: 'Lấy danh sách Chương trình Đào tạo thành công', 
        data: programs 
    };
  }
  @Post()
    async createProgram(@Body() createProgramData: any) { // 💡 Thay thế DTO bằng 'any'
        const program = await this.departmentService.createProgram(createProgramData);
        return { success: true, message: 'Tạo chương trình đào tạo thành công.', data: program };
    }

    // ✅ UPDATE
    @Put(':id')
    async updateProgram(@Param('id') id: number, @Body() updateProgramData: any) { // 💡 Thay thế DTO bằng 'any'
        const program = await this.departmentService.updateProgram(id, updateProgramData);
        return { success: true, message: 'Cập nhật CTĐT thành công.', data: program };
    }

    // ✅ DELETE (Giữ nguyên)
    @Delete(':id')
    async deleteProgram(@Param('id') id: number) {
        await this.departmentService.deleteProgram(id);
        return { success: true, message: 'Xóa CTĐT thành công.' };
    }
    // ✅ Lấy chương trình khung theo ngành & chuyên ngành
@Get(':ma_nganh/:ma_chuyen_nganh')
async getProgramByMajor(
  @Param('ma_nganh') ma_nganh: string,
  @Param('ma_chuyen_nganh') ma_chuyen_nganh: string,
) {
  const hocPhanList = await this.departmentService.findProgramByMajor(ma_nganh, ma_chuyen_nganh);
  return {
    success: true,
    message: 'Lấy chương trình khung thành công',
    data: hocPhanList,
  };
}

// ✅ Lấy chương trình khung nhóm theo học kỳ
@Get(':ma_nganh/:ma_chuyen_nganh/group-by-hocky')
async getProgramGroupedBySemester(
  @Param('ma_nganh') ma_nganh: string,
  @Param('ma_chuyen_nganh') ma_chuyen_nganh: string,
) {
  const grouped = await this.departmentService.findProgramGroupedBySemester(ma_nganh, ma_chuyen_nganh);
  return {
    success: true,
    message: 'Lấy chương trình khung theo học kỳ thành công',
    data: grouped,
  };
}
}