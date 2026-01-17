import { Component, OnInit } from '@angular/core';
import { AdminService, DashboardResponse } from 'src/app/core/services/admin.service';

@Component({
  selector: 'app-dashbord',
  templateUrl: './dashbord.component.html',
  styleUrls: ['./dashbord.component.css']
})
export class DashbordComponent implements OnInit {
  data?: DashboardResponse;
  loading = false;
  error = '';

  constructor(private admin: AdminService) {}

  ngOnInit(): void {
    this.loading = true;
    this.admin.getDashboard().subscribe({
      next: (res) => {
        this.data = res;
        this.loading = false;
      },
      error: (err) => {
        this.error = err?.error?.message || 'Erreur chargement dashboard';
        this.loading = false;
      }
    });
  }

  stat(key: string): number {
    return this.data?.stats?.[key] ?? 0;
  }
}
