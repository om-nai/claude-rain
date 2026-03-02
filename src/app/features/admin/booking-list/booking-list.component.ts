import { Component, OnInit } from '@angular/core';
import { BookingService } from '../../../core/services/booking.service';
import { Booking } from '../../../models/booking.model';

@Component({
  selector: 'app-booking-list',
  templateUrl: './booking-list.component.html'
})
export class BookingListComponent implements OnInit {
  bookings: Booking[] = [];
  filtered: Booking[] = [];
  loading = false;
  searchTerm = '';
  filterStatus = 'ALL';

  constructor(private bookingService: BookingService) {}

  ngOnInit(): void { this.loadBookings(); }

  loadBookings(): void {
    this.loading = true;
    this.bookingService.getAllBookings().subscribe({
      next: (res) => {
        this.loading = false;
        this.bookings = res.success ? res.data : [];
        this.applyFilter();
      },
      error: () => { this.loading = false; }
    });
  }

  applyFilter(): void {
    let list = this.filterStatus === 'ALL' ? this.bookings : this.bookings.filter(b => b.status === this.filterStatus);
    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      list = list.filter(b =>
        b.trainName.toLowerCase().includes(term) ||
        b.trainNumber.toLowerCase().includes(term) ||
        b.originStation.toLowerCase().includes(term) ||
        b.destinationStation.toLowerCase().includes(term) ||
        b.bookingId.toString().includes(term) ||
        b.customerId.toString().includes(term)
      );
    }
    this.filtered = list;
  }

  onSearch(): void { this.applyFilter(); }
  onFilterChange(status: string): void { this.filterStatus = status; this.applyFilter(); }

  getStatusClass(status: string): string {
    if (status === 'CONFIRMED') return 'badge-confirmed';
    if (status === 'CANCELLED') return 'badge-cancelled';
    return 'badge-pending';
  }

  get confirmedCount(): number { return this.bookings.filter(b => b.status === 'CONFIRMED').length; }
  get cancelledCount(): number { return this.bookings.filter(b => b.status === 'CANCELLED').length; }
  get totalRevenue(): number {
    return this.bookings.filter(b => b.status === 'CONFIRMED').reduce((s, b) => s + b.totalFare, 0);
  }
}
