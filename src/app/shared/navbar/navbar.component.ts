import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { LoggedInUser } from '../../models/customer.model';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html'
})
export class NavbarComponent implements OnInit {
  user: LoggedInUser | null = null;

  constructor(public authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    this.user = this.authService.getLoggedInUser();
  }

  logout(): void {
    this.authService.logout();
  }

  get isAdmin(): boolean { return this.authService.isAdmin(); }
  get isCustomer(): boolean { return this.authService.isCustomer(); }
}
