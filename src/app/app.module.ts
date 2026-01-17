import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { JwtInterceptor } from './core/interceptors/jwt.interceptor';
import { AuthModule } from './auth/auth.module';
import { FormateurModule } from './formateur/formateur.module';
import { EtudiantModule } from './etudiant/etudiant.module';
import { SidebarComponent } from './layout/sidebar/sidebar.component';
import { ProfileModule } from './shared/profile/profile.module';
import { AdminModule } from './admin/admin.module';

@NgModule({
  declarations: [
    AppComponent,
    SidebarComponent,

  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
        AdminModule
,
    AuthModule,
    HttpClientModule,
    FormateurModule,
    EtudiantModule,


  ],
providers: [
  { provide: HTTP_INTERCEPTORS, useClass: JwtInterceptor, multi: true }
],
  bootstrap: [AppComponent]
})
export class AppModule { }
