// DKMH_Frontend/src/app/features/admin/admin-teachers/admin-teachers.component.ts
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common'; // Cần cho *ngIf, *ngFor
import { FormsModule } from '@angular/forms'; // Cần cho [(ngModel)]
import { GiangVienService } from '../../../core/services/giang-vien.service'; // Service đã fix API URL
import { HttpClientModule } from '@angular/common/http'; // Cần cho việc sử dụng HttpClient

// 💡 Định nghĩa lại kiểu dữ liệu (Nếu không dùng Interface, dùng 'any')
interface GiangVien {
    _id: string; 
    ma_gv: string;
    ten_giang_vien: string;
    nganh_day: string; // Tên khoa
    chuyen_nganh?: string; // Tên chuyên ngành
    email?: string;
    so_dien_thoai?: string;
    trang_thai?: 'Đang dạy' | 'Tạm nghỉ' | 'Đã nghỉ việc';
    so_lop_day?: number; // Trường bổ sung cho hiển thị
}

@Component({
    selector: 'app-admin-teachers',
    standalone: true,
    // 💡 Thêm HttpClientModule vào imports
    imports: [CommonModule, FormsModule, HttpClientModule], 
    templateUrl: './admin-teachers.component.html',
    styleUrl: './admin-teachers.component.css'
})
export class AdminTeachersComponent implements OnInit {
    
    // Dữ liệu bảng
    giangViens: any[] = []; 
    isLoading: boolean = false;
    errorMessage: string | null = null;
    
    // Logic Form
    isEditMode: boolean = false;
    // Dữ liệu form cho cả Thêm mới và Cập nhật
    currentGV: any = this.resetGiangVien();

    // Dữ liệu giả định cho dropdowns
    khoas = ['Tất cả khoa', 'Công nghệ thông tin', 'An toàn thông tin', 'Khoa học máy tính'];
    trangThaiList = ['Đang dạy', 'Tạm nghỉ', 'Đã nghỉ việc'];
    nganhList = ['CNTT', 'ATTT', 'Khoa học máy tính'];


    // 💡 Thêm ChangeDetectorRef
    constructor(private gvService: GiangVienService, private cdr: ChangeDetectorRef) { }

    ngOnInit(): void {
        this.loadGiangViens();
    }
    
    // Hàm khởi tạo/reset form
    resetGiangVien(): GiangVien {
        this.isEditMode = false;
        return {
            _id: '',
            ma_gv: '',
            ten_giang_vien: '',
            nganh_day: '',
            chuyen_nganh: '',
            email: '',
            so_dien_thoai: '',
            trang_thai: 'Đang dạy', // Giá trị mặc định
            so_lop_day: 0
        };
    }

    // ===============================================
    // === LOGIC TẢI DỮ LIỆU ===
    // ===============================================

    loadGiangViens(): void {
        this.isLoading = true;
        this.errorMessage = null;

        this.gvService.getAllGiangViens().subscribe({
            next: (response) => {
                // 💡 Giả định response.data là mảng Giảng viên
                this.giangViens = (response.data as GiangVien[]).map(gv => ({
                    ...gv,
                    // Thêm dữ liệu giả định/mặc định nếu thiếu
                    chuyen_nganh: gv.chuyen_nganh || 'Chưa rõ',
                    trang_thai: gv.trang_thai || 'Đang dạy',
                    so_lop_day: gv.so_lop_day || Math.floor(Math.random() * 5)
                }));
                this.isLoading = false;
                this.cdr.detectChanges();
            },
            error: (err) => {
                this.errorMessage = err.error?.message || 'Lỗi tải dữ liệu giảng viên.';
                this.isLoading = false;
                this.cdr.detectChanges();
            }
        });
    }

    // ===============================================
    // === LOGIC CRUD FORM ===
    // ===============================================
    
    // ✅ KHI BẤM NÚT THÊM/HỦY TRÊN TOOLBAR
    toggleAddMode(): void {
        // Nếu đang ở chế độ sửa, bấm nút sẽ hủy sửa và reset form
        if (this.isEditMode) {
            this.currentGV = this.resetGiangVien();
        } else {
            // Nếu không phải edit, reset form và cuộn xuống
            this.currentGV = this.resetGiangVien();
            document.querySelector('.form-section')?.scrollIntoView({ behavior: 'smooth' });
        }
    }

    // ✅ SUBMIT FORM (Thêm mới hoặc Cập nhật)
    onSubmit(): void {
        if (!this.currentGV.ma_gv || !this.currentGV.ten_giang_vien) {
            alert('Vui lòng nhập đầy đủ Mã và Tên Giảng viên.');
            return;
        }

        const dataToSend = { 
            ...this.currentGV,
            // Đảm bảo số lớp dạy là number khi gửi lên (nếu có)
            so_lop_day: Number(this.currentGV.so_lop_day || 0)
        };
        
        if (this.isEditMode) {
            // Cập nhật
            this.gvService.updateGiangVien(this.currentGV.ma_gv, dataToSend).subscribe({
                next: () => {
                    alert('Cập nhật giảng viên thành công!');
                    this.loadGiangViens();
                    this.currentGV = this.resetGiangVien();
                },
                error: (err) => alert(`Cập nhật thất bại: ${err.error?.message || 'Lỗi server.'}`)
            });
        } else {
            // Thêm mới
            this.gvService.createGiangVien(dataToSend).subscribe({
                next: () => {
                    alert('Thêm giảng viên thành công!');
                    this.loadGiangViens();
                    this.currentGV = this.resetGiangVien();
                },
                error: (err) => alert(`Thêm thất bại: ${err.error?.message || 'Lỗi server.'}`)
            });
        }
    }

    // ✅ EDIT (KHI BẤM NÚT TRÊN BẢNG)
    onEdit(gv: any): void {
        this.isEditMode = true;
        this.currentGV = { ...gv }; // Sao chép đối tượng vào form model
        document.querySelector('.form-section')?.scrollIntoView({ behavior: 'smooth' });
    }

    // ✅ DELETE
    onDelete(ma_gv: string): void {
        if (!confirm(`Bạn có chắc chắn muốn xóa giảng viên có mã ${ma_gv} không?`)) return;
        
        this.gvService.deleteGiangVien(ma_gv).subscribe({
            next: () => {
                alert('Xóa giảng viên thành công!');
                this.loadGiangViens();
            },
            error: (err) => {
                alert(`Xóa thất bại: ${err.error?.message || 'Lỗi không xác định'}`);
            }
        });
    }

    // Hàm tiện ích: Lấy class CSS cho Trạng thái
    getStatusClass(status: string | undefined): string {
        if (!status) return 'inactive'; 
        return status.toLowerCase().includes('đang dạy') ? 'active' : 'inactive';
    }
}