import { Component, OnInit } from '@angular/core';
import { EtudiantApiService, SeanceDto } from 'src/app/core/services/etudiant-api.service';

@Component({
  selector: 'app-planning-page',
  templateUrl: './planning-page.component.html',
  styleUrls: ['./planning-page.component.css']
})
export class PlanningPageComponent implements OnInit {

  from?: string;
  to?: string;

  // filtres métier
  selectedCoursCode: string = '';
  selectedSalleId: string = '';

  seances: SeanceDto[] = [];
  loading = false;

  // listes pour selects
  coursOptions: { code: string; titre: string }[] = [];
  salleOptions: { id: string; nom: string }[] = [];

  constructor(private api: EtudiantApiService) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.api.mySeances(this.from, this.to).subscribe({
      next: (data) => {
        this.seances = data;
        this.loading = false;
        this.buildOptions();
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      }
    });
  }

  // filtre côté front (simple et rapide)
  get filteredSeances(): SeanceDto[] {
    return this.seances.filter(s => {
      const okCours = !this.selectedCoursCode || s.coursCode === this.selectedCoursCode;
      const okSalle = !this.selectedSalleId || String(s.salleId) === String(this.selectedSalleId);
      return okCours && okSalle;
    });
  }

  private buildOptions(): void {
    // cours
    const coursMap = new Map<string, string>();
    this.seances.forEach(s => {
      if (s.coursCode) coursMap.set(s.coursCode, s.coursTitre || s.coursCode);
    });
    this.coursOptions = Array.from(coursMap.entries())
      .map(([code, titre]) => ({ code, titre }))
      .sort((a, b) => a.titre.localeCompare(b.titre));

    // salles
    const salleMap = new Map<string, string>();
    this.seances.forEach(s => {
      if (s.salleId != null) salleMap.set(String(s.salleId), s.salleNom || `Salle ${s.salleId}`);
    });
    this.salleOptions = Array.from(salleMap.entries())
      .map(([id, nom]) => ({ id, nom }))
      .sort((a, b) => a.nom.localeCompare(b.nom));
  }

  resetFilters(): void {
    this.from = undefined;
    this.to = undefined;
    this.selectedCoursCode = '';
    this.selectedSalleId = '';
    this.load();
  }

  downloadPdf(): void {
    this.api.planningPdf(this.from, this.to).subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'planning.pdf';
        a.click();
        window.URL.revokeObjectURL(url);
      },
      error: (err) => console.error(err)
    });
  }
}
