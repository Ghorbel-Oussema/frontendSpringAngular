import { Component, OnInit } from '@angular/core';
import { AdminService, PageResponse, Salle } from 'src/app/core/services/admin.service';

@Component({
  selector: 'app-salles',
  templateUrl: './salles.component.html',
  styleUrls: ['./salles.component.css']
})
export class SallesComponent implements OnInit {
  keyword = '';
  page = 0;
  size = 5;

  data?: PageResponse<Salle>;
  loading = false;

  // ✅ form modal-like (simple)
  showForm = false;
  editId: number | null = null;
  form: Partial<Salle> = { nom: '', capacite: 0 };

  constructor(private admin: AdminService) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.admin.getSallesPage(this.keyword, this.page, this.size).subscribe({
      next: (res) => { this.data = res; this.loading = false; },
      error: () => { this.loading = false; alert('Erreur chargement salles'); }
    });
  }

  search(): void { this.page = 0; this.load(); }
  prev(): void { if (this.page > 0) { this.page--; this.load(); } }
  next(): void { if (this.data && !this.data.last) { this.page++; this.load(); } }

  openCreate(): void {
    this.showForm = true;
    this.editId = null;
    this.form = { nom: '', capacite: 0 };
  }

  openEdit(s: Salle): void {
    this.showForm = true;
    this.editId = s.id;
    this.form = { nom: s.nom, capacite: s.capacite };
  }

  closeForm(): void {
    this.showForm = false;
    this.editId = null;
  }

  save(): void {
    const nom = (this.form.nom || '').trim();
    const capacite = Number(this.form.capacite);

    if (!nom) { alert('Nom obligatoire'); return; }
    if (!Number.isFinite(capacite) || capacite <= 0) { alert('Capacité invalide'); return; }

    if (this.editId == null) {
      this.admin.createSalle({ nom, capacite }).subscribe({
        next: () => { this.closeForm(); this.load(); },
        error: () => alert('Erreur création')
      });
    } else {
      this.admin.updateSalle(this.editId, { nom, capacite }).subscribe({
        next: () => { this.closeForm(); this.load(); },
        error: () => alert('Erreur update')
      });
    }
  }

  delete(id: number): void {
    if (!confirm('Supprimer cette salle ?')) return;
    this.admin.deleteSalle(id).subscribe({
      next: () => this.load(),
      error: () => alert('Erreur suppression')
    });
  }
}
