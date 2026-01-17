import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {

  private api = environment.apiUrl + '/auth';

  constructor(private http: HttpClient) {}

  // 🔐 LOGIN
  login(data: { email: string; password: string }) {
    return this.http.post<any>(`${this.api}/login`, data);
  }

  // 📝 REGISTER
  register(data: { email: string; password: string; role: string }) {
    return this.http.post(`${this.api}/register`, data);
  }

  // 🚪 LOGOUT
  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
  }

  // 🔎 AUTH CHECK
  isAuthenticated(): boolean {
    return !!localStorage.getItem('token');
  }

  // 🎫 TOKEN
  getToken(): string | null {
    return localStorage.getItem('token');
  }

  // 🧩 ROLE
  getRole(): string | null {
    return localStorage.getItem('role');
  }
}

