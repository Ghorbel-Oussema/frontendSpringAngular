import { Component, OnInit } from '@angular/core';
import { AdminService, SeanceUpsertRequest } from 'src/app/core/services/admin.service';

@Component({
  selector: 'app-seances',
  templateUrl: './seances.component.html',
  styleUrls: ['./seances.component.css']
})
export class SeancesComponent implements OnInit {
  keyword = '';
  page = 0;
  size = 5;

  seancesPage: any; // Page<Seance>
  loading = false;

  // dropdown data
  cours: any[] = [];
  salles: any[] = [];
  groupes: any[] = [];

  // form
  showForm = false;
  editId: number | null = null;

  form: SeanceUpsertRequest = {
    date: '',
    heureDebut: '',
    heureFin: '',
    coursCode: null,
    salleId: null,
    groupeId: null
  };

  constructor(private admin: AdminService) {}

  ngOnInit(): void { this.load(); }

  load(): void {
    this.loading = true;
    this.admin.getSeances(this.keyword, this.page, this.size).subscribe({
      next: (res) => {
        this.seancesPage = res.seances;
        // tu peux aussi utiliser res.cours/res.salles/res.groupes (car endpoint list les renvoie)
        this.cours = res.cours || [];
        this.salles = res.salles || [];
        this.groupes = res.groupes || [];
        this.loading = false;
      },
      error: () => { this.loading = false; alert('Erreur chargement séances'); }
    });
  }

  search(): void { this.page = 0; this.load(); }
  prev(): void { if (this.page > 0) { this.page--; this.load(); } }
  next(): void { if (this.seancesPage && !this.seancesPage.last) { this.page++; this.load(); } }

  openCreate(): void {
    this.showForm = true;
    this.editId = null;
    this.form = {
      date: '',
      heureDebut: '',
      heureFin: '',
      coursCode: null,
      salleId: null,
      groupeId: null
    };
  }

  openEdit(s: any): void {
    this.showForm = true;
    this.editId = s.id;

    this.form = {
      date: s?.date || '',
      heureDebut: s?.heureDebut || '',
      heureFin: s?.heureFin || '',
      coursCode: s?.cours?.code ?? null,
      salleId: s?.salle?.id ?? null,
      groupeId: s?.groupe?.id ?? null
    };
  }

  closeForm(): void {
    this.showForm = false;
    this.editId = null;
  }

  save(): void {
    if (!this.form.date) { alert('Date obligatoire'); return; }
    if (!this.form.heureDebut) { alert('Heure début obligatoire'); return; }
    if (!this.form.heureFin) { alert('Heure fin obligatoire'); return; }

    if (this.editId == null) {
      this.admin.createSeance(this.form).subscribe({
        next: () => { this.closeForm(); this.load(); },
        error: () => alert('Erreur création séance')
      });
    } else {
      this.admin.updateSeance(this.editId, this.form).subscribe({
        next: () => { this.closeForm(); this.load(); },
        error: () => alert('Erreur update séance')
      });
    }
  }

  delete(id: number): void {
    if (!confirm('Supprimer cette séance ?')) return;
    this.admin.deleteSeance(id).subscribe({
      next: () => this.load(),
      error: () => alert('Erreur suppression')
    });
  }

  coursLabel(s: any): string { return s?.cours?.code || s?.cours?.titre || '-'; }
  salleLabel(s: any): string { return s?.salle?.nom || '-'; }
  groupeLabel(s: any): string { return s?.groupe?.nom || s?.groupe?.libelle || '-'; }
}
