import { Component, OnInit } from '@angular/core';
import { CoursDto, FormateurApiService } from 'src/app/core/services/formateur-api.service';

@Component({
  selector: 'app-cours-list',
  templateUrl: './cours-list.component.html',
  styleUrls: ['./cours-list.component.css']
})
export class CoursListComponent implements  OnInit {
  cours: CoursDto[] = [];
  loading = false;

  constructor(private api: FormateurApiService) {}

  ngOnInit(): void {
    this.loading = true;
    this.api.myCours().subscribe({
      next: (d) => { this.cours = d; this.loading = false; },
      error: (e) => { console.error(e); this.loading = false; }
    });
  }
}
