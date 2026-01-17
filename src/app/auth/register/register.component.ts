import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/core/services/auth.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html'
})
export class RegisterComponent {

  email = '';
  password = '';
  role = '';
  message = '';

  constructor(private auth: AuthService,private router: Router) {}

  register() {
    this.auth.register({
      email: this.email,
      password: this.password,
      role: this.role
    }).subscribe(() => {
      this.message = 'Compte créé. En attente de validation par l’admin.';
      setTimeout(() => {
      this.router.navigate(['./../login']);

      },100 );

    });
  }
}
