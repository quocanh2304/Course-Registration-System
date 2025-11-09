// DKMH_Frontend/src/app/features/student/register/student-register.component.ts
import { Component, OnInit } from '@angular/core';
import { SubjectService } from '../../../core/services/subject.service';
import { RegistrationService } from '../../../core/services/registration.service';
import { UserService } from '../../../core/services/user.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-student-register',
  standalone: true, // ✅ Thêm dòng này
  imports: [
    CommonModule,    // ✅ Cho *ngIf, *ngFor, [ngClass]
    FormsModule,     // ✅ Cho [(ngModel)]
    HttpClientModule // ✅ Cho gọi API trong service
  ],
  templateUrl: './student-register.component.html',
  styleUrls: ['./student-register.component.css'],
})
export class StudentRegisterComponent implements OnInit {
  ma_sv = '2001220167';
  hoc_ky = '2025.1';

  electives: any[] = [];
  pendingCourses: any[] = [];
  completedCourses: any[] = [];
  message = '';
  creditLimit = 24;

  constructor(
    private subjectService: SubjectService,
    private regService: RegistrationService,
    private userService: UserService
  ) {}

  ngOnInit() {
    this.loadAll();
  }

  /** 🔹 Load tất cả dữ liệu */
  loadAll() {
    this.subjectService.getElectives().subscribe({
      next: (res) => (this.electives = res),
      error: () => (this.message = 'Không tải được danh sách môn học.'),
    });

    this.regService.getPending(this.ma_sv).subscribe({
      next: (res) => (this.pendingCourses = res),
    });

    this.regService.getCompleted(this.ma_sv).subscribe({
      next: (res) => (this.completedCourses = res),
    });
  }

  /** 🔹 Kiểm tra điều kiện đăng ký */
  canRegister(mon: any): { ok: boolean; reason?: string } {
    if (this.pendingCourses.find((x) => x.ma_mon === mon.ma_hoc_phan))
      return { ok: false, reason: 'Đang chờ xác nhận' };
    if (this.completedCourses.find((x) => x.ma_mon === mon.ma_hoc_phan))
      return { ok: false, reason: 'Đã hoàn tất' };
    if (this.getCurrentCredits() + mon.so_tin_chi > this.creditLimit)
      return { ok: false, reason: 'Vượt giới hạn TC' };
    return { ok: true };
  }

  /** 🔹 Đăng ký môn */
  register(mon: any) {
    const data = {
      ma_sv: this.ma_sv,
      hoc_ky: this.hoc_ky,
      ma_mon: mon.ma_hoc_phan,
      ma_lop_hp: `LHP_${mon.ma_hoc_phan}`,
      ten_mon: mon.ten,
    };

    this.regService.registerCourse(data).subscribe({
      next: (res) => {
        this.message = res.message || 'Đăng ký thành công';
        this.loadAll();
      },
      error: (err) => (this.message = err.error?.message || 'Lỗi khi đăng ký'),
    });
  }

  confirm(ma_mon: string) {
    this.regService.confirmRegistration({ ma_sv: this.ma_sv, ma_mon }).subscribe({
      next: () => this.loadAll(),
    });
  }

  cancel(ma_mon: string) {
    this.regService.cancelRegistration({ ma_sv: this.ma_sv, ma_mon }).subscribe({
      next: () => this.loadAll(),
    });
  }

  /** 🔹 Tính tổng tín chỉ đang có */
  getCurrentCredits() {
    return this.completedCourses.reduce((sum, c) => sum + (c.tc || 0), 0);
  }
}
