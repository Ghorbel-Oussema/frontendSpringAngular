import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashbordComponent } from './dashbord/dashbord.component';
import { UsersComponent } from './users/users.component';
import { CoursComponent } from './cours/cours.component';
import { EtudiantsComponent } from './etudiants/etudiants.component';
import { FormateursComponent } from './formateurs/formateurs.component';
import { GroupesComponent } from './groupes/groupes.component';
import { NotesComponent } from './notes/notes.component';
import { SallesComponent } from './salles/salles.component';
import { SeancesComponent } from './seances/seances.component';
import { SpecialitesComponent } from './specialites/specialites.component';
import { CalendarComponent } from './calendar/calendar.component';

const routes: Routes = [
 { path: '', redirectTo: '', pathMatch: 'full' },
  { path: '', component: DashbordComponent },
  { path: 'users', component: UsersComponent },
   { path: 'cours', component: CoursComponent },
  { path: 'etudiants', component: EtudiantsComponent },
  { path: 'formateurs', component: FormateursComponent },
  { path: 'groupes', component: GroupesComponent },
  { path: 'notes', component: NotesComponent },
  { path: 'salles', component: SallesComponent },
  { path: 'seances', component: SeancesComponent },
  { path: 'specialites', component: SpecialitesComponent },
    { path: 'calendar', component: CalendarComponent }, // ✅ NEW

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule {}
