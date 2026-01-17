import { CoursDetailsComponent } from './cours-details/cours-details.component';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EtudiantRoutingModule } from './etudiant-routing.module';
import { DashboardComponent } from './dashboard/dashboard.component';
import { NotesComponent } from './notes/notes.component';
import { FormsModule } from '@angular/forms';
import { PlanningPageComponent } from './planning-page/planning-page.component';
import { PlanningCalendarComponent } from './planning-calendar/planning-calendar.component';
import { PlanningTableComponent } from './planning-table/planning-table.component';

@NgModule({
  declarations: [CoursDetailsComponent, DashboardComponent, NotesComponent, PlanningPageComponent, PlanningCalendarComponent, PlanningTableComponent],
  imports: [FormsModule,
    CommonModule, EtudiantRoutingModule]
})
export class EtudiantModule { }
