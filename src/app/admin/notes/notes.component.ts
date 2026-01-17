import { Component, OnInit } from '@angular/core';
import { AdminService, Note, PageResponse } from 'src/app/core/services/admin.service';

@Component({
  selector: 'app-notes',
  templateUrl: './notes.component.html',
  styleUrls: ['./notes.component.css']
})
export class NotesComponent implements OnInit {
  page = 0;
  size = 5;

  data?: PageResponse<Note>;
  loading = false;

  // form data
  showForm = false;
  editId: number | null = null;

  etudiants: any[] = [];
  cours: any[] = [];

  form = {
    etudiantId: null as number | null,
    coursCode: '' as string,
    valeur: null as number | null
  };

  constructor(private admin: AdminService) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.admin.getNotesPage(this.page, this.size).subscribe({
      next: (res) => { this.data = res; this.loading = false; },
      error: () => { this.loading = false; alert('Erreur chargement notes'); }
    });
  }

  prev(): void { if (this.page > 0) { this.page--; this.load(); } }
  next(): void { if (this.data && !this.data.last) { this.page++; this.load(); } }

  async openCreate(): Promise<void> {
    this.showForm = true;
    this.editId = null;
    await this.loadFormData();
    this.form = { etudiantId: null, coursCode: '', valeur: null };
  }

  async openEdit(n: any): Promise<void> {
    this.showForm = true;
    this.editId = n.id;
    await this.loadFormData();

    // ⚠️ adapte selon structure JSON de Note
    this.form = {
      etudiantId: n?.etudiant?.id ?? null,
      coursCode: n?.cours?.code ?? '',
      valeur: n?.valeur ?? null
    };
  }

  closeForm(): void {
    this.showForm = false;
    this.editId = null;
  }

  loadFormData(): Promise<void> {
    return new Promise((resolve) => {
      this.admin.getNotesFormData().subscribe({
        next: (res) => {
          this.etudiants = res.etudiants || [];
          this.cours = res.cours || [];
          resolve();
        },
        error: () => {
          alert('Erreur form-data notes');
          resolve();
        }
      });
    });
  }

  save(): void {
    if (!this.form.etudiantId) { alert('Choisir un étudiant'); return; }
    if (!this.form.coursCode) { alert('Choisir un cours'); return; }
    if (this.form.valeur == null || this.form.valeur < 0) { alert('Valeur invalide'); return; }

    // ⚠️ corps JSON: tu dois matcher ton backend Note entity
    // souvent Note contient { etudiant: {id}, cours: {code}, valeur }
    const payload: any = {
      valeur: this.form.valeur,
      etudiant: { id: this.form.etudiantId },
      cours: { code: this.form.coursCode }
    };

    if (this.editId == null) {
      this.admin.createNote(payload).subscribe({
        next: () => { this.closeForm(); this.load(); },
        error: () => alert('Erreur création note')
      });
    } else {
      this.admin.updateNote(this.editId, payload).subscribe({
        next: () => { this.closeForm(); this.load(); },
        error: () => alert('Erreur update note')
      });
    }
  }

  delete(id: number): void {
    if (!confirm('Supprimer cette note ?')) return;
    this.admin.deleteNote(id).subscribe({
      next: () => this.load(),
      error: () => alert('Erreur suppression')
    });
  }

  etudiantLabel(n: any): string {
    return n?.etudiant?.matricule || n?.etudiant?.nom || '-';
  }
  coursLabel(n: any): string {
    return n?.cours?.code || n?.cours?.titre || '-';
  }
}
