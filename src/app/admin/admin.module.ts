import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AdminRoutingModule } from './admin-routing.module';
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
import { AdminPlanningCalendarComponent } from './admin-planning-calendar/admin-planning-calendar.component';
import { NgChartsModule } from 'ng2-charts';

@NgModule({
  declarations: [
    DashbordComponent,
    UsersComponent,
    CoursComponent,
    EtudiantsComponent,
    FormateursComponent,
    GroupesComponent,
    NotesComponent,
    SallesComponent,
    SeancesComponent,
    SpecialitesComponent,
    CalendarComponent,
    AdminPlanningCalendarComponent
  ],
  imports: [NgChartsModule,CommonModule, FormsModule, AdminRoutingModule]
})
export class AdminModule { }
