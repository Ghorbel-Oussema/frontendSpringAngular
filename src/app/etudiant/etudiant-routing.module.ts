import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { NotesComponent } from './notes/notes.component';
import { CoursDetailsComponent } from './cours-details/cours-details.component';
import { PlanningPageComponent } from './planning-page/planning-page.component';

const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'notes', component: NotesComponent },
  { path: 'planning', component: PlanningPageComponent },
  { path: 'cours/:code', component: CoursDetailsComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class EtudiantRoutingModule {}
