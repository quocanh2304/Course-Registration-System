// src/app/features/admin/subjects/admin-subjects.component.ts
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { SubjectService } from '../../../core/services/subject.service'; 
import { CommonModule } from '@angular/common'; // Cần cho *ngIf, *ngFor
import { FormsModule } from '@angular/forms'; // Cần cho [(ngModel)]


interface Subject {
    ma_hoc_phan: string;
    ten: string;
    khoi: string;
    loai: string;
    hoc_ky: number;
    so_tin_chi: number;

}

@Component({
  selector: 'app-admin-subjects',
  standalone: true, 
  imports: [CommonModule, FormsModule], 
  templateUrl: './admin-subjects.component.html',
  styleUrl: './admin-subjects.component.css'
})
export class AdminSubjectsComponent implements OnInit {
    
    subjects: any[] = []; // Dùng any do không dùng Interface rõ ràng
    isLoading: boolean = false;
    errorMessage: string | null = null;
    isEditModalOpen: boolean = false;
    isAddModalOpen: boolean = false;
    // 💡 ĐỔI TÊN Form Model (Giờ chỉ dùng cho Modal Sửa)
    editFormModel: any = { 
        ma_hoc_phan: '', 
        ten: '', 
        khoi: '', 
        loai: '', 
        hoc_ky: null,
        so_tin_chi: null, 
    };
    
    // 💡 FORM RIÊNG cho việc THÊM MỚI
    addFormModel: any = {
        ma_hoc_phan: '', 
        ten: '', 
        khoi: '', 
        loai: '', 
        hoc_ky: null,
        so_tin_chi: null,
    };
    
    // Giả định các biến cần thiết cho việc thêm môn học vào DB lồng ghép
    // Frontend cần phải biết mã ngành/chuyên ngành để thêm môn học vào đúng chỗ.
    selectedMaNganh: string = '7480201'; // Ví dụ: Mã ngành CNTT
    selectedMaChuyenNganh: string = 'CNPM'; // Ví dụ: Mã chuyên ngành CNPM


    constructor(private subjectService: SubjectService, private cdr: ChangeDetectorRef) { }

    ngOnInit(): void {
        this.loadSubjects();
        this.resetAddForm();
    }
    
    // ===============================================
    // === LOGIC TẢI DỮ LIỆU ===
    // ===============================================

    loadSubjects(): void {
        // ... (Logic loadSubjects không đổi)
        console.log('--- ĐANG GỌI loadSubjects() ---');
        this.isLoading = true;
        this.errorMessage = null;

        this.subjectService.getAllSubjects().subscribe({
            next: (response) => {
                // 💡 THÊM LOG NÀY để kiểm tra cấu trúc data
                console.log('Phản hồi API:', response);
                console.log('Phần data:', response.data);
                
                // 💡 Đảm bảo response.data là MẢNG trước khi gán
                if (Array.isArray(response.data)) {
                    this.subjects = response.data;
                } else {
                    console.error('Lỗi: Backend không trả về mảng trong trường "data".', response.data);
                    this.errorMessage = 'Lỗi cấu trúc dữ liệu từ server.';
                }

                this.isLoading = false;
                this.cdr.detectChanges();
            },
            error: (err) => {
                this.errorMessage = err.error?.message || 'Lỗi tải dữ liệu môn học.';
                this.isLoading = false;
                this.cdr.detectChanges();
            }
        });
    }

    // ===============================================
    // === LOGIC CRUD ===
    // ===============================================
    openAddModal(): void {
        this.resetAddForm();
        this.isAddModalOpen = true; // 💡 Mở modal Thêm
    }

    closeAddModal(): void {
        this.isAddModalOpen = false;
    }
    submitAddForm(): void {
    if (!this.addFormModel.ma_hoc_phan || !this.addFormModel.ten) {
        alert('Vui lòng nhập đầy đủ thông tin bắt buộc.');
        return;
    }

    const subjectData = { 
        ...this.addFormModel,
        hoc_ky: Number(this.addFormModel.hoc_ky),
        so_tin_chi: Number(this.addFormModel.so_tin_chi)
    };

    // 💡 SỬA LẠI THỨ TỰ THAM SỐ GỌI API TRONG SERVICE
    this.subjectService.createSubject(subjectData, this.selectedMaNganh, this.selectedMaChuyenNganh).subscribe({
        next: () => {
            alert('Thêm môn học thành công!');
            this.loadSubjects();
            this.closeAddModal();
        },
        error: (err) => alert(`Thêm thất bại: ${err.error?.message || 'Lỗi server.'}`)
    });
}
    resetAddForm(): void {
        this.addFormModel = { ma_hoc_phan: '', ten: '', khoi: '', loai: '', hoc_ky: null, so_tin_chi: null };
    }

    // 💡 LOGIC KHI BẤM NÚT SỬA TRÊN BẢNG
    editSubject(subject: any): void {
        // Copy dữ liệu của môn học vào form model và mở modal
        this.editFormModel = { ...subject };
        this.isEditModalOpen = true; // 💡 Mở Modal
    }
    submitEditForm(): void {
        const subjectData = { 
            ...this.editFormModel,
            hoc_ky: Number(this.editFormModel.hoc_ky),
            so_tin_chi: Number(this.editFormModel.so_tin_chi)
        };

        this.subjectService.updateSubject(subjectData.ma_hoc_phan, subjectData).subscribe({
            next: () => {
                alert('Cập nhật môn học thành công!');
                this.loadSubjects();
                this.closeEditModal(); // Đóng Modal sau khi sửa
            },
            error: (err) => alert(`Cập nhật thất bại: ${err.error?.message || 'Lỗi server.'}`)
        });
    }

    closeEditModal(): void { // Đổi tên closeModal
        this.isEditModalOpen = false;
    }

    deleteSubject(maHocPhan: string): void {
        if (!confirm(`Bạn có chắc chắn muốn xóa môn học ${maHocPhan}?`)) return;
        
        this.subjectService.deleteSubject(maHocPhan).subscribe({
            next: () => {
                alert('Xóa môn học thành công!');
                this.loadSubjects(); // Tải lại danh sách
            },
            error: (err) => {
                alert(`Xóa thất bại: ${err.error?.message || 'Lỗi không xác định'}`);
            }
        });
    }
    
}