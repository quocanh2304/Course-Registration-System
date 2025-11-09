// DKMH_Frontend/src/app/core/services/giang-vien.service.ts

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
// 💡 Đã loại bỏ import { environment } từ mẫu service mới

@Injectable({
    providedIn: 'root'
})
export class GiangVienService {
    private apiUrl = 'http://localhost:3000/api/giang-vien'; 

    constructor(private http: HttpClient) { }

    /**
     * Lấy danh sách tất cả Giảng viên
     */
    getAllGiangViens(): Observable<any> { 
        return this.http.get<any>(this.apiUrl); 
    }

    /**
     * Thêm Giảng viên mới
     * @param data Dữ liệu giảng viên mới (any)
     */
    createGiangVien(data: any): Observable<any> {
        return this.http.post<any>(this.apiUrl, data);
    }

    /**
     * @param ma_gv Mã giảng viên cần cập nhật
     * @param data Dữ liệu cập nhật (any)
     */
    updateGiangVien(ma_gv: string, data: any): Observable<any> {
        return this.http.put<any>(`${this.apiUrl}/${ma_gv}`, data);
    }

    /**
     * Xóa Giảng viên theo ma_gv
     * @param ma_gv Mã giảng viên cần xóa
     */
    deleteGiangVien(ma_gv: string): Observable<any> {
        return this.http.delete<any>(`${this.apiUrl}/${ma_gv}`);
    }
}