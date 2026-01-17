import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';
import { RoleGuard } from './core/guards/role.guard';

const routes: Routes = [

 { path: '', redirectTo: 'login', pathMatch: 'full' },

  {
    path: 'login',
    loadChildren: () =>
      import('./auth/auth.module').then(m => m.AuthModule)
  },
  {
    path: 'profile',
    loadChildren: () =>
      import('./shared/profile/profile.module').then(m => m.ProfileModule),
  },

  {
    path: 'admin',
    loadChildren: () =>
      import('./admin/admin.module').then(m => m.AdminModule),
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['ROLE_ADMIN'] }
  },

  {
    path: 'etudiant',
    loadChildren: () =>
      import('./etudiant/etudiant.module').then(m => m.EtudiantModule),
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['ROLE_ETUDIANT'] }
  },

  {
    path: 'formateur',
    loadChildren: () =>
      import('./formateur/formateur.module').then(m => m.FormateurModule),
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['ROLE_FORMATEUR'] }
  },

  { path: '**', redirectTo: 'login' }
];



@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
