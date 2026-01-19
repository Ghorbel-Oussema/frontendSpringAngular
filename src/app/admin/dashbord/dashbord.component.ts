import { Component, OnInit } from '@angular/core';
import { AdminService, DashboardResponse } from 'src/app/core/services/admin.service';

import { ChartConfiguration, ChartType } from 'chart.js';

@Component({
  selector: 'app-dashbord',
  templateUrl: './dashbord.component.html',
  styleUrls: ['./dashbord.component.css']
})
export class DashbordComponent implements OnInit {
  data?: DashboardResponse;
  loading = false;
  error = '';

  // ---------- CHARTS ----------
  barCoursParFormateur: ChartConfiguration<'bar'>['data'] = { labels: [], datasets: [] };
  barCoursParSpecialite: ChartConfiguration<'bar'>['data'] = { labels: [], datasets: [] };
  doughnutEtudiantsParGroupe: ChartConfiguration<'doughnut'>['data'] = { labels: [], datasets: [] };

  barOptions: ChartConfiguration<'bar'>['options'] = {
    responsive: true,
    plugins: { legend: { display: false } }
  };

  doughnutOptions: ChartConfiguration<'doughnut'>['options'] = {
    responsive: true,
    plugins: { legend: { position: 'bottom' } }
  };

  constructor(private admin: AdminService) {}

  ngOnInit(): void {
    this.loading = true;
    this.admin.getDashboard().subscribe({
      next: (res) => {
        this.data = res;
        this.buildCharts(res);
        this.loading = false;
      },
      error: (err) => {
        this.error = err?.error?.message || 'Erreur chargement dashboard';
        this.loading = false;
      }
    });
  }

  stat(key: string): number {
    return this.data?.stats?.[key] ?? 0;
  }

  // res.coursParFormateur / etudiantsParGroupe / coursParSpecialite
  // souvent c'est un tableau du genre: [ ["nom", 3], ["nom2", 1] ]
  private buildCharts(res: DashboardResponse): void {
    // ----- Cours par formateur (bar) -----
    const cpf = this.toPairs(res.coursParFormateur);
    this.barCoursParFormateur = {
      labels: cpf.map(x => x.label),
      datasets: [{ data: cpf.map(x => x.value), label: 'Cours' }]
    };

    // ----- Etudiants par groupe (doughnut) -----
    const epg = this.toPairs(res.etudiantsParGroupe);
    this.doughnutEtudiantsParGroupe = {
      labels: epg.map(x => x.label),
      datasets: [{ data: epg.map(x => x.value) }]
    };

    // ----- Cours par spécialité (bar) -----
    const cps = this.toPairs(res.coursParSpecialite);
    this.barCoursParSpecialite = {
      labels: cps.map(x => x.label),
      datasets: [{ data: cps.map(x => x.value), label: 'Cours' }]
    };
  }

  private toPairs(input: any): { label: string; value: number }[] {
    if (!input) return [];

    // cas classique: [ ["A", 2], ["B", 3] ]
    if (Array.isArray(input)) {
      return input
        .map((row: any) => {
          if (Array.isArray(row) && row.length >= 2) {
            return { label: String(row[0]), value: Number(row[1]) };
          }
          // si backend renvoie {label:'', value:} par exemple
          if (row?.label != null && row?.value != null) {
            return { label: String(row.label), value: Number(row.value) };
          }
          return null;
        })
        .filter(Boolean) as any;
    }

    // cas object: { "A": 2, "B": 3 }
    if (typeof input === 'object') {
      return Object.keys(input).map(k => ({ label: k, value: Number(input[k]) }));
    }

    return [];
  }
}
