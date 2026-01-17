import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/core/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html'
})
export class LoginComponent {

  email = '';
  password = '';
  error = '';

  constructor(
    private auth: AuthService,
    private router: Router
  ) {
   }

  login() {

    this.auth.login({
      email: this.email,
      password: this.password
    }).subscribe({
      next: (res) => {
        localStorage.setItem('token', res.token);
        localStorage.setItem('role', res.role);

        switch (res.role) {
          case 'ROLE_ADMIN':
            this.router.navigate(['/admin']);
            break;
          case 'ROLE_ETUDIANT':
            this.router.navigate(['/etudiant']);
            break;
          case 'ROLE_FORMATEUR':
            this.router.navigate(['/formateur']);
            break;
        }
      }
      ,
      error: () => {
        this.error = 'Email ou mot de passe incorrect';
      }
    });
  }

}
