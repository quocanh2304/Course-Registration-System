// DKMH_Frontend/src/app/core/services/registration.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class RegistrationService {
  private apiUrl = 'http://localhost:3000/registration';

  constructor(private http: HttpClient) {}

  getCompleted(ma_sv: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/completed/${ma_sv}`);
  }

  getPending(ma_sv: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/pending/${ma_sv}`);
  }

  registerCourse(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, data, this.jsonHeader());
  }

  confirmRegistration(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/confirm`, data, this.jsonHeader());
  }

  cancelRegistration(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/cancel`, data, this.jsonHeader());
  }

  private jsonHeader() {
    return { headers: new HttpHeaders({ 'Content-Type': 'application/json' }) };
  }
}
