import { Component, OnInit } from '@angular/core';
import { AdminService, Cours, PageResponse } from 'src/app/core/services/admin.service';

@Component({
  selector: 'app-cours',
  templateUrl: './cours.component.html',
  styleUrls: ['./cours.component.css']
})
export class CoursComponent implements OnInit {
  keyword = '';
  page = 0;
  size = 5;

  data?: PageResponse<Cours>;
  loading = false;

  constructor(private admin: AdminService) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.admin.getCours(this.keyword, this.page, this.size).subscribe({
      next: res => { this.data = res; this.loading = false; },
      error: _ => { this.loading = false; alert('Erreur chargement cours'); }
    });
  }

  search(): void { this.page = 0; this.load(); }
  prev(): void { if (this.page > 0) { this.page--; this.load(); } }
  next(): void { if (this.data && !this.data.last) { this.page++; this.load(); } }

  delete(code: string): void {
    if (!confirm('Supprimer ce cours ?')) return;
    this.admin.deleteCours(code).subscribe({ next: () => this.load() });
  }
}
