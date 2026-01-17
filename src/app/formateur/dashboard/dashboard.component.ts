import { Component, OnInit } from '@angular/core';
import { FormateurApiService, FormateurDto } from 'src/app/core/services/formateur-api.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
    host: { 'data-role': 'formateur' }

})
export class DashboardComponent implements OnInit {
  me?: FormateurDto;
  loading = false;

  constructor(private api: FormateurApiService) {}

  ngOnInit(): void {
    this.loading = true;
    this.api.me().subscribe({
      next: (d) => { this.me = d; this.loading = false; },
      error: (e) => { console.error(e); this.loading = false; }
    });
  }
}
