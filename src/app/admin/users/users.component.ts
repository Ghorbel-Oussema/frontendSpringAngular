import { Component, OnInit } from '@angular/core';
import { AdminService, PageResponse, User } from 'src/app/core/services/admin.service';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.css']
})
export class UsersComponent implements OnInit {
  page = 0;
  size = 6;

  data?: PageResponse<User>;
  loading = false;
  error = '';

  constructor(private admin: AdminService) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.admin.getUsers(this.page, this.size).subscribe({
      next: (res) => {
        this.data = res;
        this.loading = false;
      },
      error: (err) => {
        this.error = err?.error?.message || 'Erreur chargement users';
        this.loading = false;
      }
    });
  }

  prev(): void {
    if (this.page > 0) {
      this.page--;
      this.load();
    }
  }

  next(): void {
    if (this.data && !this.data.last) {
      this.page++;
      this.load();
    }
  }

  toggle(u: User): void {
    this.admin.toggleUser(u.id).subscribe({
      next: () => this.load(),
      error: () => alert("Erreur toggle")
    });
  }

  roleName(u: User): string {
    return u.role?.name ?? '';
  }
}
