import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { AlertService, AlertMessage } from '../../core/services/alert.service';

@Component({
  selector: 'app-alert',
  template: `
    <div class="toast-container" *ngIf="alert">
      <div class="toast show align-items-center border-0" role="alert"
           [ngClass]="'text-bg-' + alert.type">
        <div class="d-flex">
          <div class="toast-body fw-semibold">
            <i class="bi me-2" [ngClass]="{
              'bi-check-circle-fill': alert.type === 'success',
              'bi-x-circle-fill': alert.type === 'danger',
              'bi-exclamation-triangle-fill': alert.type === 'warning',
              'bi-info-circle-fill': alert.type === 'info'
            }"></i>
            {{ alert.message }}
          </div>
          <button type="button" class="btn-close btn-close-white me-2 m-auto"
                  (click)="dismiss()"></button>
        </div>
      </div>
    </div>
  `
})
export class AlertComponent implements OnInit, OnDestroy {
  alert: AlertMessage | null = null;
  private sub!: Subscription;

  constructor(private alertService: AlertService) {}

  ngOnInit(): void {
    this.sub = this.alertService.alert$.subscribe(a => this.alert = a);
  }

  dismiss(): void { this.alertService.clear(); }

  ngOnDestroy(): void { this.sub.unsubscribe(); }
}
