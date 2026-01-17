import { Component, Input } from '@angular/core';
import { SeanceDto } from 'src/app/core/services/etudiant-api.service';

@Component({
  selector: 'app-planning-table',
  templateUrl: './planning-table.component.html',
  styleUrls: ['./planning-table.component.css']
})
export class PlanningTableComponent {
  @Input() seances: SeanceDto[] = [];
}
