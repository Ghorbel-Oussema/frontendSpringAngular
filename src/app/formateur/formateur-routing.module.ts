import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { CoursListComponent } from './cours/cours-list/cours-list.component';
import { NotesPageComponent } from './notes/notes-page/notes-page.component';
import { PlanningPageComponent } from './planning/planning-page/planning-page.component';
import { CoursDetailsComponent } from './cours/cours-details/cours-details.component';

const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'cours', component: CoursListComponent },
  { path: 'cours/:code', component: CoursDetailsComponent },
  { path: 'planning', component: PlanningPageComponent! },
  { path: 'notes', component: NotesPageComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FormateurRoutingModule {}
