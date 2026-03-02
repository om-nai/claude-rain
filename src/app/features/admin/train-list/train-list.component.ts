import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { TrainService } from '../../../core/services/train.service';
import { AlertService } from '../../../core/services/alert.service';
import { Train } from '../../../models/train.model';

@Component({
  selector: 'app-train-list',
  templateUrl: './train-list.component.html'
})
export class TrainListComponent implements OnInit {
  trains: Train[] = [];
  filtered: Train[] = [];
  loading = false;
  searchTerm = '';
  trainToDelete: Train | null = null;
  deleting = false;
  updatingStatus: { [trainNumber: string]: boolean } = {};

  constructor(
    private trainService: TrainService,
    private alertService: AlertService,
    private router: Router
  ) {}

  ngOnInit(): void { this.loadTrains(); }

  loadTrains(): void {
    this.loading = true;
    this.trainService.getAllTrains().subscribe({
      next: (res) => {
        this.loading = false;
        this.trains = res.success ? res.data : [];
        this.applySearch();
      },
      error: () => { this.loading = false; }
    });
  }

  applySearch(): void {
    const term = this.searchTerm.toLowerCase();
    this.filtered = this.trains.filter(t =>
      t.trainName.toLowerCase().includes(term) ||
      t.trainNumber.toLowerCase().includes(term) ||
      t.originStation.toLowerCase().includes(term) ||
      t.destinationStation.toLowerCase().includes(term)
    );
  }

  onSearch(): void { this.applySearch(); }

  onStatusToggle(train: Train, event: Event): void {
    const input = event.target as HTMLInputElement | null;
    const nextValue = !!input?.checked;
    const previous = train.isActive;
    train.isActive = nextValue;
    this.updatingStatus[train.trainNumber] = true;

    this.trainService.updateTrain(train.trainNumber, { isActive: nextValue } as any).subscribe({
      next: (res) => {
        this.updatingStatus[train.trainNumber] = false;
        if (!res.success) {
          train.isActive = previous;
          this.alertService.error(res.message || 'Could not update train status.');
        }
      },
      error: (err) => {
        this.updatingStatus[train.trainNumber] = false;
        train.isActive = previous;
        this.alertService.error(err?.error?.message || 'Could not update train status.');
      }
    });
  }

  editTrain(train: Train): void {
    this.router.navigate(['/admin/trains/edit', train.trainNumber]);
  }

  openDeleteModal(train: Train): void { this.trainToDelete = train; }

  confirmDelete(): void {
    if (!this.trainToDelete) return;
    this.deleting = true;
    this.trainService.deleteTrain(this.trainToDelete.trainNumber).subscribe({
      next: (res) => {
        this.deleting = false;
        this.trainToDelete = null;
        if (res.success) {
          this.alertService.success('Train deleted successfully.');
          this.loadTrains();
        } else {
          this.alertService.error(res.message);
        }
      },
      error: (err) => {
        this.deleting = false;
        this.trainToDelete = null;
        this.alertService.error(err?.error?.message || 'Delete failed.');
      }
    });
  }

  getDuration(minutes: number): string {
    return `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
  }
}
