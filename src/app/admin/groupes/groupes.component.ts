import { Component, OnInit } from '@angular/core';
import { AdminService, Groupe, PageResponse } from 'src/app/core/services/admin.service';

@Component({
  selector: 'app-groupes',
  templateUrl: './groupes.component.html',
  styleUrls: ['./groupes.component.css']
})
export class GroupesComponent implements OnInit {
  keyword = '';
  page = 0;
  size = 5;

  data?: PageResponse<Groupe>;
  loading = false;

  constructor(private admin: AdminService) {}

  ngOnInit(): void { this.load(); }

  load(): void {
    this.loading = true;
    this.admin.getGroupesPage(this.keyword, this.page, this.size).subscribe({
      next: res => { this.data = res; this.loading = false; },
      error: _ => { this.loading = false; alert('Erreur groupes'); }
    });
  }

  search(): void { this.page = 0; this.load(); }
  prev(): void { if (this.page > 0) { this.page--; this.load(); } }
  next(): void { if (this.data && !this.data.last) { this.page++; this.load(); } }

  delete(id: number): void {
    if (!confirm('Supprimer groupe ?')) return;
    this.admin.deleteGroupe(id).subscribe({ next: () => this.load() });
  }
}
