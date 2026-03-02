import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { TrainService } from '../../../core/services/train.service';
import { AlertService } from '../../../core/services/alert.service';
import { Train } from '../../../models/train.model';

@Component({
  selector: 'app-search-trains',
  templateUrl: './search-trains.component.html'
})
export class SearchTrainsComponent {
  searchForm: FormGroup;
  trains: Train[] = [];
  loading = false;
  searched = false;
  sortBy = 'departure';

  constructor(
    private fb: FormBuilder,
    private trainService: TrainService,
    private alertService: AlertService,
    private router: Router
  ) {
    this.searchForm = this.fb.group({
      origin: ['', Validators.required],
      destination: ['', Validators.required],
      numberOfPassengers: [1, [Validators.required, Validators.min(1), Validators.max(6)]]
    });
  }

  get f() { return this.searchForm.controls; }

  onSearch(): void {
    if (this.searchForm.invalid) { this.searchForm.markAllAsTouched(); return; }
    this.loading = true;
    this.searched = false;
    const { origin, destination, numberOfPassengers } = this.searchForm.value;

    const call = this.sortBy === 'departure'
      ? this.trainService.getTrainsSortedByDeparture(origin, destination)
      : this.trainService.getTrainsWithAvailableSeats(origin, destination, numberOfPassengers);

    call.subscribe({
      next: (res) => {
        this.loading = false;
        this.searched = true;
        this.trains = res.success ? res.data : [];
        if (!res.success) this.alertService.warning(res.message);
      },
      error: (err) => {
        this.loading = false;
        this.searched = true;
        this.trains = [];
        this.alertService.warning(err?.error?.message || 'No trains found for this route.');
      }
    });
  }

  bookNow(train: Train): void {
    this.router.navigate(['/customer/book-ticket'], {
      queryParams: {
        trainId: train.trainId,
        trainNumber: train.trainNumber,
        passengers: this.searchForm.value.numberOfPassengers,
        origin: this.searchForm.value.origin,
        destination: this.searchForm.value.destination
      }
    });
  }

  getDuration(minutes: number): string {
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return `${h}h ${m}m`;
  }
}
