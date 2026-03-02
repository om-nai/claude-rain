import { Component, OnInit } from '@angular/core';
import { CustomerService } from '../../../core/services/customer.service';
import { TrainService } from '../../../core/services/train.service';
import { BookingService } from '../../../core/services/booking.service';
import { Booking } from '../../../models/booking.model';

export interface ChartBar {
  month: string;
  count: number;
  heightPct: number;
}

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './dashboard.component.html'
})
export class AdminDashboardComponent implements OnInit {
  totalTrains = 0;
  totalCustomers = 0;
  totalBookings = 0;
  confirmedBookings = 0;
  pendingBookings = 0;

  allBookings: Booking[] = [];
  loading = false;

  // Search & filter
  searchQuery = '';
  statusFilter = 'ALL';

  // Chart
  chartBars: ChartBar[] = [];

  constructor(
    private customerService: CustomerService,
    private trainService: TrainService,
    private bookingService: BookingService
  ) {}

  ngOnInit(): void {
    this.loading = true;
    this.trainService.getAllTrains().subscribe(res => {
      if (res.success) this.totalTrains = res.data.length;
    });
    this.customerService.getAllCustomers().subscribe(res => {
      if (res.success) this.totalCustomers = res.data.length;
    });
    this.bookingService.getAllBookings().subscribe(res => {
      this.loading = false;
      if (res.success) {
        this.allBookings = res.data;
        this.totalBookings = res.data.length;
        this.confirmedBookings = res.data.filter(b => b.status === 'CONFIRMED').length;
        this.pendingBookings = res.data.filter(b => b.status === 'PENDING').length;
        this.buildChart(res.data);
      }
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

  private buildChart(bookings: Booking[]): void {
    const now = new Date();
    const months: { label: string; key: string }[] = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      const label = d.toLocaleString('default', { month: 'short' });
      months.push({ label, key });
    }

    const counts = months.map(m => {
      const count = bookings.filter(b => {
        if (!b.travelDate) return false;
        return b.travelDate.startsWith(m.key);
      }).length;
      return { month: m.label, count };
    });

    const max = Math.max(...counts.map(c => c.count), 1);
    this.chartBars = counts.map(c => ({
      month: c.month,
      count: c.count,
      heightPct: Math.round((c.count / max) * 100)
    }));
  }

  getStatusClass(status: string): string {
    if (status === 'CONFIRMED') return 'badge-confirmed';
    if (status === 'CANCELLED') return 'badge-cancelled';
    return 'badge-pending';
  }
}
