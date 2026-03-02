import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TrainService } from '../../../core/services/train.service';
import { BookingService } from '../../../core/services/booking.service';
import { AuthService } from '../../../core/services/auth.service';
import { AlertService } from '../../../core/services/alert.service';
import { Train } from '../../../models/train.model';
import { Booking } from '../../../models/booking.model';

@Component({
  selector: 'app-book-ticket',
  templateUrl: './book-ticket.component.html'
})
export class BookTicketComponent implements OnInit {
  bookForm: FormGroup;
  train: Train | null = null;
  confirmedBooking: Booking | null = null;
  loading = false;
  step: 'form' | 'confirm' | 'success' = 'form';
  today = new Date().toISOString().split('T')[0];
  maxDate = new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private trainService: TrainService,
    private bookingService: BookingService,
    private authService: AuthService,
    private alertService: AlertService
  ) {
    this.bookForm = this.fb.group({
      travelDate: ['', Validators.required],
      numberOfPassengers: [1, [Validators.required, Validators.min(1), Validators.max(6)]]
    });
  }

  ngOnInit(): void {
    const params = this.route.snapshot.queryParams;
    const trainId = params['trainId'];
    const passengers = +params['passengers'] || 1;
    this.bookForm.patchValue({ numberOfPassengers: passengers });

    if (trainId) {
      this.trainService.getTrainByNumber(params['trainNumber']).subscribe({
        next: (res) => { if (res.success) this.train = res.data; },
        error: () => this.alertService.error('Could not load train details.')
      });
    }
  }

  get f() { return this.bookForm.controls; }

  get totalFare(): number {
    if (!this.train) return 0;
    return this.train.farePerSeat * this.bookForm.value.numberOfPassengers;
  }

  onReview(): void {
    if (this.bookForm.invalid) { this.bookForm.markAllAsTouched(); return; }
    this.step = 'confirm';
  }

  onConfirm(): void {
    if (!this.train) return;
    const userId = this.authService.getCurrentUserId();
    if (!userId) { this.router.navigate(['/login']); return; }

    this.loading = true;
    this.bookingService.bookTicket({
      customerId: userId,
      trainId: this.train.trainId,
      originStation: this.train.originStation,
      destinationStation: this.train.destinationStation,
      travelDate: this.bookForm.value.travelDate,
      numberOfPassengers: this.bookForm.value.numberOfPassengers
    }).subscribe({
      next: (res) => {
        this.loading = false;
        if (res.success) {
          this.confirmedBooking = res.data;
          this.step = 'success';
        } else {
          this.alertService.error(res.message);
          this.step = 'form';
        }
      },
      error: (err) => {
        this.loading = false;
        this.alertService.error(err?.error?.message || 'Booking failed. Please try again.');
        this.step = 'form';
      }
    });
  }

  goBack(): void { this.step = 'form'; }
  goHome(): void { this.router.navigate(['/customer/dashboard']); }
  goBookings(): void { this.router.navigate(['/customer/my-bookings']); }
}
