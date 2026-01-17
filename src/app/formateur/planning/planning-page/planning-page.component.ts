import { Component, OnInit } from '@angular/core';
import { FormateurApiService, CoursDto, SeanceDto, GroupeMiniDto } from 'src/app/core/services/formateur-api.service';

@Component({
  selector: 'app-planning-page',
  templateUrl: './planning-page.component.html',
  styleUrls: ['./planning-page.component.css']
})
export class PlanningPageComponent implements OnInit {
  from?: string;
  to?: string;

  coursCode?: string;
  groupeId?: number;
  salleId?: number;

  cours: CoursDto[] = [];
  groupes: GroupeMiniDto[] = []; // on les remplit quand on choisit un cours
  seances: SeanceDto[] = [];

  loading = false;

  constructor(private api: FormateurApiService) {}

  ngOnInit(): void {
    this.api.myCours().subscribe({ next: (d) => this.cours = d });
    this.load();
  }

  onCoursChange(): void {
    this.groupeId = undefined;
    if (!this.coursCode) { this.groupes = []; return; }
    this.api.coursGroupes(this.coursCode).subscribe({ next: (g) => this.groupes = g });
  }

  load(): void {
    this.loading = true;
    this.api.planning(this.from, this.to, this.coursCode, this.groupeId, this.salleId).subscribe({
      next: (d) => { this.seances = d; this.loading = false; },
      error: (e) => { console.error(e); this.loading = false; }
    });
  }
}
