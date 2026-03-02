import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';
import { AdminGuard } from './core/guards/admin.guard';

// Auth
import { LoginComponent } from './features/auth/login/login.component';
import { RegisterComponent } from './features/auth/register/register.component';

// Customer
import { CustomerDashboardComponent } from './features/customer/dashboard/dashboard.component';
import { SearchTrainsComponent } from './features/customer/search-trains/search-trains.component';
import { BookTicketComponent } from './features/customer/book-ticket/book-ticket.component';
import { MyBookingsComponent } from './features/customer/my-bookings/my-bookings.component';
import { ProfileComponent } from './features/customer/profile/profile.component';

// Admin
import { AdminDashboardComponent } from './features/admin/dashboard/dashboard.component';
import { TrainListComponent } from './features/admin/train-list/train-list.component';
import { TrainFormComponent } from './features/admin/train-form/train-form.component';
import { CustomerListComponent } from './features/admin/customer-list/customer-list.component';
import { BookingListComponent } from './features/admin/booking-list/booking-list.component';

const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },

  // Customer routes
  {
    path: 'customer',
    canActivate: [AuthGuard],
    children: [
      { path: 'dashboard', component: CustomerDashboardComponent },
      { path: 'search-trains', component: SearchTrainsComponent },
      { path: 'book-ticket', component: BookTicketComponent },
      { path: 'my-bookings', component: MyBookingsComponent },
      { path: 'profile', component: ProfileComponent },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },

  // Admin routes
  {
    path: 'admin',
    canActivate: [AuthGuard, AdminGuard],
    children: [
      { path: 'dashboard', component: AdminDashboardComponent },
      { path: 'trains', component: TrainListComponent },
      { path: 'trains/new', component: TrainFormComponent },
      { path: 'trains/edit/:trainNumber', component: TrainFormComponent },
      { path: 'customers', component: CustomerListComponent },
      { path: 'bookings', component: BookingListComponent },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },

  { path: '**', redirectTo: '/login' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
