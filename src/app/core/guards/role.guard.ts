import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({ providedIn: 'root' })
export class RoleGuard implements CanActivate {

  constructor(
    private auth: AuthService,
    private router: Router
  ) {}

  canActivate(route: ActivatedRouteSnapshot): boolean {

    const expectedRoles: string[] = route.data['roles'];
    const userRole = this.auth.getRole();

    if (!this.auth.isAuthenticated() || !userRole) {
      this.router.navigate(['/login']);
      return false;
    }

    if (!expectedRoles.includes(userRole)) {
      // 🔴 accès refusé → redirection selon rôle
      switch (userRole) {
        case 'ROLE_ADMIN':
          this.router.navigate(['/admin']);
          break;
        case 'ROLE_ETUDIANT':
          this.router.navigate(['/etudiant']);
          break;
        case 'ROLE_FORMATEUR':
          this.router.navigate(['/formateur']);
          break;
        default:
          this.router.navigate(['/login']);
      }
      return false;
    }

    return true;
  }
}
