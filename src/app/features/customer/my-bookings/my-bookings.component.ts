import { Component, OnInit } from '@angular/core';
import { BookingService } from '../../../core/services/booking.service';
import { AuthService } from '../../../core/services/auth.service';
import { AlertService } from '../../../core/services/alert.service';
import { Booking, CancellationRequest } from '../../../models/booking.model';

@Component({
  selector: 'app-my-bookings',
  templateUrl: './my-bookings.component.html'
})
export class MyBookingsComponent implements OnInit {
  bookings: Booking[] = [];
  filtered: Booking[] = [];
  loading = false;
  cancellingId: number | null = null;
  filterStatus = 'ALL';
  bookingToCancel: Booking | null = null;

  constructor(
    private bookingService: BookingService,
    private authService: AuthService,
    private alertService: AlertService
  ) {}

  ngOnInit(): void { this.loadBookings(); }

  loadBookings(): void {
    const userId = this.authService.getCurrentUserId();
    if (!userId) return;
    this.loading = true;
    this.bookingService.getBookingHistory(userId).subscribe({
      next: (res) => {
        this.loading = false;
        this.bookings = res.success ? res.data : [];
        this.applyFilter();
      },
      error: () => { this.loading = false; }
    });
  }

  applyFilter(): void {
    this.filtered = this.filterStatus === 'ALL'
      ? this.bookings
      : this.bookings.filter(b => b.status === this.filterStatus);
  }

  onFilterChange(status: string): void {
    this.filterStatus = status;
    this.applyFilter();
  }

  openCancelModal(booking: Booking): void {
    this.bookingToCancel = booking;
  }

  confirmCancel(): void {
    if (!this.bookingToCancel) return;
    const userId = this.authService.getCurrentUserId();
    if (!userId) return;

    this.cancellingId = this.bookingToCancel.bookingId;
    const req: CancellationRequest = {
      bookingId: this.bookingToCancel.bookingId,
      customerId: userId
    };

    this.bookingService.cancelBooking(req).subscribe({
      next: (res) => {
        this.cancellingId = null;
        this.bookingToCancel = null;
        if (res.success) {
          this.alertService.success('Booking cancelled successfully. Seats released.');
          this.loadBookings();
        } else {
          this.alertService.error(res.message);
        }
      },
      error: (err) => {
        this.cancellingId = null;
        this.bookingToCancel = null;
        this.alertService.error(err?.error?.message || 'Cancellation failed. Must be 24h before travel.');
      }
    });
  }

  canCancel(booking: Booking): boolean {
    if (booking.status !== 'CONFIRMED') return false;
    const travelDate = new Date(booking.travelDate);
    const cutoff = new Date(travelDate.getTime() - 24 * 60 * 60 * 1000);
    return new Date() < cutoff;
  }

  getStatusClass(status: string): string {
    if (status === 'CONFIRMED') return 'badge-confirmed';
    if (status === 'CANCELLED') return 'badge-cancelled';
    return 'badge-pending';
  }

  get confirmedCount(): number { return this.bookings.filter(b => b.status === 'CONFIRMED').length; }
  get cancelledCount(): number { return this.bookings.filter(b => b.status === 'CANCELLED').length; }
}
