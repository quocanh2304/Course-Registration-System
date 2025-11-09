import { Component, OnInit } from '@angular/core';
import { DepartmentService } from '../../../core/services/department.service';
import { CommonModule } from '@angular/common'; // Cần cho *ngIf, *ngFor
import { FormsModule } from '@angular/forms'; // Cần cho [(ngModel)]

// 💡 Lưu ý: Dữ liệu Backend trả về là ProgramSummary (gần giống Ngành, không phải Khoa)
// Trong code này, tôi dùng 'any' để khớp với yêu cầu của bạn, nhưng logic sẽ áp dụng cho Program/Ngành.

@Component({
  selector: 'app-admin-departments',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-departments.component.html',
  styleUrl: './admin-departments.component.css'
})
export class AdminDepartmentsComponent implements OnInit {

  // Dữ liệu lấy từ API
  programs: any[] = []; 
  isLoading: boolean = false;
  errorMessage: string | null = null;
  
  // Model cho Form Thêm/Sửa
  isEditMode: boolean = false;
  currentProgramId: number | null = null; // ID của Program đang được sửa
  
  newProgram: any = {
    // Lưu ý: Các trường này không khớp chính xác với DB (DB phức tạp hơn), nhưng giữ theo Form HTML của bạn.
    ma_nganh: '', // Dùng ma_nganh để đại diện cho Mã khoa
    ten_nganh: '', // Dùng ten_nganh để đại diện cho Tên khoa
    khoa_quan_ly: '', // Không có trong DB, chỉ dùng cho Form
    so_chuyen_nganh: 0
  };

  // Biến cho thanh tìm kiếm
  searchTerm: string = '';

  constructor(private departmentService: DepartmentService) {}

  ngOnInit(): void {
    this.loadPrograms();
  }

  // ===============================================
  // === LOGIC TẢI DỮ LIỆU ===
  // ===============================================

  loadPrograms(): void {
    this.isLoading = true;
    this.errorMessage = null;

    this.departmentService.getAllPrograms().subscribe({
        next: (response) => {
            // Dữ liệu ProgramSummary từ backend có các trường: ma_nganh, ten_nganh, so_chuyen_nganh, v.v.
            this.programs = response.data;
            this.isLoading = false;
        },
        error: (err) => {
            this.errorMessage = err.error?.message || 'Lỗi tải dữ liệu Chương trình Đào tạo.';
            this.isLoading = false;
        }
    });
  }

  // ===============================================
  // === LOGIC CRUD ===
  // ===============================================

  // Hàm mở form thêm mới
  openCreateForm(): void {
    this.isEditMode = false;
    this.currentProgramId = null;
    this.resetForm();
  }

  // Hàm gửi form (Thêm mới hoặc Cập nhật)
  submitForm(): void {
    if (!this.newProgram.ma_nganh || !this.newProgram.ten_nganh) {
        alert('Vui lòng nhập Mã ngành và Tên ngành.');
        return;
    }
    
    // Đảm bảo số là kiểu Number
    this.newProgram.so_chuyen_nganh = Number(this.newProgram.so_chuyen_nganh);

    if (this.isEditMode && this.currentProgramId !== null) {
        // Cập nhật
        this.departmentService.updateProgram(this.currentProgramId, this.newProgram).subscribe({
            next: () => {
                alert('Cập nhật thành công!');
                this.loadPrograms();
                this.resetForm();
            },
            error: (err) => alert(`Cập nhật thất bại: ${err.error?.message || 'Lỗi server.'}`)
        });
    } else {
        // Thêm mới
        this.departmentService.createProgram(this.newProgram).subscribe({
            next: () => {
                alert('Thêm mới thành công!');
                this.loadPrograms();
                this.resetForm();
            },
            error: (err) => alert(`Thêm mới thất bại: ${err.error?.message || 'Lỗi server.'}`)
        });
    }
  }

  // Bấm nút Sửa trên bảng
  editProgram(program: any): void {
    this.isEditMode = true;
    // 💡 LƯU Ý: Backend API trả về ID là _id, thường là ObjectId. 
    // Nếu bạn đang dùng ID số, hãy điều chỉnh cho phù hợp.
    this.currentProgramId = program._id; 
    
    // Gán dữ liệu vào form để chỉnh sửa
    this.newProgram = {
        ma_nganh: program.ma_nganh,
        ten_nganh: program.ten_nganh,
        khoa_quan_ly: program.khoa_quan_ly, // Không có trong DB, gán rỗng
        so_chuyen_nganh: program.so_chuyen_nganh
    };
  }

  // Bấm nút Xóa
  deleteProgram(id: number): void {
    if (!confirm('Bạn có chắc chắn muốn xóa Chương trình đào tạo này?')) return;

    this.departmentService.deleteProgram(id).subscribe({
        next: () => {
            alert('Xóa thành công!');
            this.loadPrograms();
        },
        error: (err) => {
            alert(`Xóa thất bại: ${err.error?.message || 'Lỗi không xác định'}`);
        }
    });
  }

  resetForm(): void {
    this.newProgram = { ma_nganh: '', ten_nganh: '', khoa_quan_ly: '', so_chuyen_nganh: 0 };
    this.isEditMode = false;
    this.currentProgramId = null;
  }

  get filteredPrograms(): any[] {
    if (!this.searchTerm) {
        return this.programs;
    }
    const term = this.searchTerm.toLowerCase();
    return this.programs.filter(p => 
        p.ten_nganh.toLowerCase().includes(term) ||
        p.ma_nganh.toLowerCase().includes(term)
    );
  }
}