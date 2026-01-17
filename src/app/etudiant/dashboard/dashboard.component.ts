import { Component, OnInit } from '@angular/core';
import { EtudiantApiService, EtudiantMeDto } from 'src/app/core/services/etudiant-api.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
    host: { 'data-role': 'etudiant' } // 🔥 IMPORTANT

})
export class DashboardComponent implements OnInit {
  me?: EtudiantMeDto;

  constructor(private api: EtudiantApiService) {}

  ngOnInit(): void {
    this.api.me().subscribe({
      next: (data) => this.me = data,
      error: (err) => console.error(err)
    });
  }
}
