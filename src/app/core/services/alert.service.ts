import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

export interface AlertMessage {
  type: 'success' | 'danger' | 'warning' | 'info';
  message: string;
}

@Injectable({ providedIn: 'root' })
export class AlertService {
  private alertSubject = new Subject<AlertMessage | null>();
  alert$ = this.alertSubject.asObservable();

  success(message: string): void {
    this.alertSubject.next({ type: 'success', message });
    setTimeout(() => this.clear(), 4000);
  }

  error(message: string): void {
    this.alertSubject.next({ type: 'danger', message });
    setTimeout(() => this.clear(), 5000);
  }

  warning(message: string): void {
    this.alertSubject.next({ type: 'warning', message });
    setTimeout(() => this.clear(), 4000);
  }

  clear(): void {
    this.alertSubject.next(null);
  }
}
