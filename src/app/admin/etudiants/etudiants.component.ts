import { Component, OnInit } from '@angular/core';
import { AdminService, Groupe } from 'src/app/core/services/admin.service';

@Component({
  selector: 'app-etudiants',
  templateUrl: './etudiants.component.html',
  styleUrls: ['./etudiants.component.css']
})
export class EtudiantsComponent implements OnInit {
  keyword = '';
  page = 0;
  size = 5;

  etudiants: any; // Page<Etudiant>
  groupes: Groupe[] = [];
  loading = false;

  constructor(private admin: AdminService) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.admin.getEtudiants(this.keyword, this.page, this.size).subscribe({
      next: (res) => {
        this.etudiants = res.etudiants;
        this.groupes = res.groupes || [];
        this.loading = false;
      },
      error: _ => { this.loading = false; alert('Erreur chargement etudiants'); }
    });
  }

  search(): void { this.page = 0; this.load(); }
  prev(): void { if (this.page > 0) { this.page--; this.load(); } }
  next(): void { if (this.etudiants && !this.etudiants.last) { this.page++; this.load(); } }

  delete(matricule: string): void {
    if (!confirm('Supprimer cet étudiant ?')) return;
    this.admin.deleteEtudiant(matricule).subscribe({ next: () => this.load() });
  }
}
