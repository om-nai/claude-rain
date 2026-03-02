import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

// Shared
import { NavbarComponent } from './shared/navbar/navbar.component';
import { FooterComponent } from './shared/footer/footer.component';
import { AlertComponent } from './shared/alert/alert.component';
import { LoaderComponent } from './shared/loader/loader.component';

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

@NgModule({
  declarations: [
    AppComponent,
    // Shared
    NavbarComponent,
    FooterComponent,
    AlertComponent,
    LoaderComponent,
    // Auth
    LoginComponent,
    RegisterComponent,
    // Customer
    CustomerDashboardComponent,
    SearchTrainsComponent,
    BookTicketComponent,
    MyBookingsComponent,
    ProfileComponent,
    // Admin
    AdminDashboardComponent,
    TrainListComponent,
    TrainFormComponent,
    CustomerListComponent,
    BookingListComponent
  ],
  imports: [
    BrowserModule,
    CommonModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}
