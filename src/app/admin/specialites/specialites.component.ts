import { Component, OnInit } from '@angular/core';
import { AdminService, PageResponse, Specialite } from 'src/app/core/services/admin.service';

@Component({
  selector: 'app-specialites',
  templateUrl: './specialites.component.html',
  styleUrls: ['./specialites.component.css']
})
export class SpecialitesComponent implements OnInit {
  keyword = '';
  page = 0;
  size = 5;

  data?: PageResponse<Specialite>;
  loading = false;

  showForm = false;
  editId: number | null = null;
  nom = '';

  constructor(private admin: AdminService) {}

  ngOnInit(): void { this.load(); }

  load(): void {
    this.loading = true;
    this.admin.getSpecialitesPage(this.keyword, this.page, this.size).subscribe({
      next: (res) => { this.data = res; this.loading = false; },
      error: () => { this.loading = false; alert('Erreur chargement spécialités'); }
    });
  }

  search(): void { this.page = 0; this.load(); }
  prev(): void { if (this.page > 0) { this.page--; this.load(); } }
  next(): void { if (this.data && !this.data.last) { this.page++; this.load(); } }

  openCreate(): void {
    this.showForm = true;
    this.editId = null;
    this.nom = '';
  }

  openEdit(s: Specialite): void {
    this.showForm = true;
    this.editId = s.id;
    this.nom = s.nom || '';
  }

  closeForm(): void {
    this.showForm = false;
    this.editId = null;
    this.nom = '';
  }

  save(): void {
    const name = this.nom.trim();
    if (!name) { alert('Nom obligatoire'); return; }

    if (this.editId == null) {
      this.admin.createSpecialite({ nom: name }).subscribe({
        next: () => { this.closeForm(); this.load(); },
        error: () => alert('Erreur création')
      });
    } else {
      this.admin.updateSpecialite(this.editId, { nom: name }).subscribe({
        next: () => { this.closeForm(); this.load(); },
        error: () => alert('Erreur update')
      });
    }
  }

  delete(id: number): void {
    if (!confirm('Supprimer cette spécialité ?')) return;
    this.admin.deleteSpecialite(id).subscribe({
      next: () => this.load(),
      error: () => alert('Erreur suppression')
    });
  }
}
