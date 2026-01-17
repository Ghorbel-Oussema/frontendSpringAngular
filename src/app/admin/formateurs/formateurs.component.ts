import { Component, OnInit } from '@angular/core';
import { AdminService, Specialite } from 'src/app/core/services/admin.service';

@Component({
  selector: 'app-formateurs',
  templateUrl: './formateurs.component.html',
  styleUrls: ['./formateurs.component.css']
})
export class FormateursComponent implements OnInit {
  keyword = '';
  page = 0;
  size = 5;

  formateurs: any; // Page<Formateur>
  specialites: Specialite[] = [];
  loading = false;

  constructor(private admin: AdminService) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.admin.getFormateurs(this.keyword, this.page, this.size).subscribe({
      next: (res) => {
        this.formateurs = res.formateurs;
        this.specialites = res.specialites || [];
        this.loading = false;
      },
      error: _ => { this.loading = false; alert('Erreur chargement formateurs'); }
    });
  }

  search(): void { this.page = 0; this.load(); }
  prev(): void { if (this.page > 0) { this.page--; this.load(); } }
  next(): void { if (this.formateurs && !this.formateurs.last) { this.page++; this.load(); } }

  delete(id: number): void {
    if (!confirm('Supprimer ce formateur ?')) return;
    this.admin.deleteFormateur(id).subscribe({ next: () => this.load() });
  }
}
