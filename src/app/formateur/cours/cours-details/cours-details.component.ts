import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormateurApiService, CoursDetailsDto, GroupeMiniDto, SeanceDto } from 'src/app/core/services/formateur-api.service';

@Component({
  selector: 'app-cours-details',
  templateUrl: './cours-details.component.html',
  styleUrls: ['./cours-details.component.css']
})
export class CoursDetailsComponent implements OnInit {
  code!: string;

  details?: CoursDetailsDto;
  groupes: GroupeMiniDto[] = [];
  seances: SeanceDto[] = [];

  from?: string;
  to?: string;

  loading = false;

  constructor(private route: ActivatedRoute, private api: FormateurApiService) {}

  ngOnInit(): void {
    this.code = this.route.snapshot.paramMap.get('code')!;
    this.loadAll();
  }

  loadAll(): void {
    this.loading = true;

    this.api.coursDetails(this.code).subscribe({
      next: (d) => this.details = d,
      error: (e) => console.error(e)
    });

    this.api.coursGroupes(this.code).subscribe({
      next: (g) => this.groupes = g,
      error: (e) => console.error(e)
    });

    this.loadSeances();
  }

  loadSeances(): void {
    this.api.coursSeances(this.code, this.from, this.to).subscribe({
      next: (s) => { this.seances = s; this.loading = false; },
      error: (e) => { console.error(e); this.loading = false; }
    });
  }
}
