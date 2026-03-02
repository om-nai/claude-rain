import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-loader',
  template: `
    <div class="loader-overlay" *ngIf="loading">
      <div class="text-center">
        <div class="spinner-border text-primary" style="width:3rem;height:3rem;" role="status"></div>
        <div class="mt-2 text-primary fw-semibold">Loading...</div>
      </div>
    </div>
  `
})
export class LoaderComponent {
  @Input() loading = false;
}
