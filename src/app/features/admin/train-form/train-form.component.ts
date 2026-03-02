import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TrainService } from '../../../core/services/train.service';
import { AlertService } from '../../../core/services/alert.service';

@Component({
  selector: 'app-train-form',
  templateUrl: './train-form.component.html'
})
export class TrainFormComponent implements OnInit {
  trainForm: FormGroup;
  isEditMode = false;
  trainNumber = '';
  loading = false;
  submitting = false;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private trainService: TrainService,
    private alertService: AlertService
  ) {
    this.trainForm = this.fb.group({
      trainNumber: ['', Validators.required],
      trainName: ['', Validators.required],
      trainType: ['EXPRESS', Validators.required],
      originStation: ['', Validators.required],
      destinationStation: ['', Validators.required],
      intermediateStops: [''],
      departureTime: ['', Validators.required],
      arrivalTime: ['', Validators.required],
      totalSeats: [100, [Validators.required, Validators.min(1)]],
      farePerSeat: [500, [Validators.required, Validators.min(1)]],
      travelDurationMinutes: [60, [Validators.required, Validators.min(1)]],
      seats1AC: [0, [Validators.min(0)]],
      seats2AC: [0, [Validators.min(0)]],
      seats3AC: [0, [Validators.min(0)]],
      seatsSleeper: [0, [Validators.min(0)]],
      seatsGeneral: [0, [Validators.min(0)]]
    });
  }

  ngOnInit(): void {
    this.trainNumber = this.route.snapshot.params['trainNumber'];
    if (this.trainNumber) {
      this.isEditMode = true;
      this.loading = true;
      this.trainForm.get('trainNumber')?.disable();
      this.trainService.getTrainByNumber(this.trainNumber).subscribe({
        next: (res) => {
          this.loading = false;
          if (res.success) {
            this.trainForm.patchValue({
              trainNumber: res.data.trainNumber,
              trainName: res.data.trainName,
              trainType: res.data.trainType,
              originStation: res.data.originStation,
              destinationStation: res.data.destinationStation,
              intermediateStops: res.data.intermediateStops,
              departureTime: res.data.departureTime,
              arrivalTime: res.data.arrivalTime,
              totalSeats: res.data.totalSeats,
              farePerSeat: res.data.farePerSeat,
              travelDurationMinutes: res.data.travelDurationMinutes,
              seats1AC: res.data.seats1AC,
              seats2AC: res.data.seats2AC,
              seats3AC: res.data.seats3AC,
              seatsSleeper: res.data.seatsSleeper,
              seatsGeneral: res.data.seatsGeneral
            });
          }
        },
        error: () => { this.loading = false; this.alertService.error('Could not load train data.'); }
      });
    }
  }

  get f() { return this.trainForm.controls; }

  onSubmit(): void {
    if (this.trainForm.invalid) { this.trainForm.markAllAsTouched(); return; }
    this.submitting = true;
    const val = this.trainForm.getRawValue();

    if (this.isEditMode) {
      this.trainService.updateTrain(this.trainNumber, val).subscribe({
        next: (res) => {
          this.submitting = false;
          if (res.success) {
            this.alertService.success('Train updated successfully!');
            this.router.navigate(['/admin/trains']);
          } else {
            this.alertService.error(res.message);
          }
        },
        error: (err) => {
          this.submitting = false;
          this.alertService.error(err?.error?.message || 'Update failed.');
        }
      });
    } else {
      this.trainService.registerTrain(val).subscribe({
        next: (res) => {
          this.submitting = false;
          if (res.success) {
            this.alertService.success('Train registered successfully!');
            this.router.navigate(['/admin/trains']);
          } else {
            this.alertService.error(res.message);
          }
        },
        error: (err) => {
          this.submitting = false;
          this.alertService.error(err?.error?.message || 'Registration failed.');
        }
      });
    }
  }

  goBack(): void { this.router.navigate(['/admin/trains']); }
}
