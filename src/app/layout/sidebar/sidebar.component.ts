import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/core/services/auth.service';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent {

 collapsed = false;
  role = this.auth.getRole();

  constructor(
    public auth: AuthService,
    private router: Router
  ) {}

  toggle() {
    this.collapsed = !this.collapsed;
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
