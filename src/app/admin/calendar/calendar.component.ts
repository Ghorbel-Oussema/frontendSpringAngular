import { Component, OnInit } from '@angular/core';
import { AdminService, SeanceDetails } from 'src/app/core/services/admin.service';

@Component({
  selector: 'app-calendar',
  templateUrl: './calendar.component.html',
  styleUrls: ['./calendar.component.css']
})
export class CalendarComponent implements OnInit {
  loading = false;

  seances: SeanceDetails[] = [];
  filteredSeances: SeanceDetails[] = [];

  showModal = false;
  selected?: SeanceDetails;

  dateFilter = ''; // "YYYY-MM-DD"

  constructor(private admin: AdminService) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.admin.getAllSeancesWithDetails().subscribe({
      next: (res) => {
        this.seances = (res || []).slice().sort((a, b) => {
          const d = (a.date || '').localeCompare(b.date || '');
          if (d !== 0) return d;
          return (a.heureDebut || '').localeCompare(b.heureDebut || '');
        });

        this.applyFilter();
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        alert('Erreur chargement planning');
      }
    });
  }

  applyFilter(): void {
    this.filteredSeances = this.dateFilter
      ? this.seances.filter(s => s.date === this.dateFilter)
      : this.seances;
  }

  openDetails(s: SeanceDetails): void {
    this.selected = s;
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
    this.selected = undefined;
  }

  time(t?: string): string {
    if (!t) return '-';
    return t.length >= 5 ? t.slice(0, 5) : t;
  }

  labelCours(s: SeanceDetails): string {
    const c = s.cours;
    if (!c) return '-';
    return c.titre ? `${c.code} - ${c.titre}` : c.code;
  }
}
