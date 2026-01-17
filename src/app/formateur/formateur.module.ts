import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormateurRoutingModule } from './formateur-routing.module';
import { DashboardComponent } from './dashboard/dashboard.component';
import { CoursListComponent } from './cours/cours-list/cours-list.component';
import { CoursDetailsComponent } from './cours/cours-details/cours-details.component';
import { PlanningPageComponent } from './planning/planning-page/planning-page.component';
import { PlanningCalendarComponent } from './planning/planning-calendar/planning-calendar.component';
import { PlanningTableComponent } from './planning/planning-table/planning-table.component';
import { NotesPageComponent } from './notes/notes-page/notes-page.component';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [DashboardComponent, CoursListComponent, CoursDetailsComponent, PlanningPageComponent, PlanningCalendarComponent, PlanningTableComponent, NotesPageComponent],
  imports: [CommonModule,FormsModule, FormateurRoutingModule]
})
export class FormateurModule { }
