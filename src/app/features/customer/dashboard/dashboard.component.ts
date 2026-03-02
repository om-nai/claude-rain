import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { BookingService } from '../../../core/services/booking.service';
import { Booking } from '../../../models/booking.model';
import { LoggedInUser } from '../../../models/customer.model';

@Component({
  selector: 'app-customer-dashboard',
  templateUrl: './dashboard.component.html'
})
export class CustomerDashboardComponent implements OnInit {
  user: LoggedInUser | null = null;
  allBookings: Booking[] = [];
  totalBookings = 0;
  confirmedBookings = 0;
  cancelledBookings = 0;
  pendingBookings = 0;
  loading = false;

  // Search & filter for table
  searchQuery = '';
  statusFilter = 'ALL';

  constructor(
    private authService: AuthService,
    private bookingService: BookingService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.user = this.authService.getLoggedInUser();
    if (this.user) this.loadBookings();
  }

  loadBookings(): void {
    this.loading = true;
    this.bookingService.getBookingHistory(this.user!.customerId).subscribe({
      next: (res) => {
        this.loading = false;
        if (res.success) {
          this.allBookings = res.data;
          this.totalBookings = res.data.length;
          this.confirmedBookings = res.data.filter(b => b.status === 'CONFIRMED').length;
          this.cancelledBookings = res.data.filter(b => b.status === 'CANCELLED').length;
          this.pendingBookings = res.data.filter(b => b.status === 'PENDING').length;
        }
      },
      error: () => { this.loading = false; }
    });
  }

  get filteredBookings(): Booking[] {
    return this.allBookings.filter(b => {
      const matchesStatus = this.statusFilter === 'ALL' || b.status === this.statusFilter;
      const q = this.searchQuery.toLowerCase().trim();
      const matchesSearch = !q
        || (b.trainName || '').toLowerCase().includes(q)
        || (b.originStation || '').toLowerCase().includes(q)
        || (b.destinationStation || '').toLowerCase().includes(q);
      return matchesStatus && matchesSearch;
    });
  }

  goSearch(): void { this.router.navigate(['/customer/search-trains']); }
  goBookings(): void { this.router.navigate(['/customer/my-bookings']); }
  goProfile(): void { this.router.navigate(['/customer/profile']); }

  getStatusClass(status: string): string {
    if (status === 'CONFIRMED') return 'badge-confirmed';
    if (status === 'CANCELLED') return 'badge-cancelled';
    return 'badge-pending';
  }
}
