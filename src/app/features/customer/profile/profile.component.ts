import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';
import { CustomerService } from '../../../core/services/customer.service';
import { AlertService } from '../../../core/services/alert.service';
import { Customer } from '../../../models/customer.model';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html'
})
export class ProfileComponent implements OnInit {
  customer: Customer | null = null;
  editForm: FormGroup;
  loading = false;
  editing = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private customerService: CustomerService,
    private alertService: AlertService
  ) {
    this.editForm = this.fb.group({
      customerName: ['', [Validators.required, Validators.pattern('^[a-zA-Z ]+$')]],
      email: ['', [Validators.required, Validators.email]],
      phoneNumber: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      address: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    const user = this.authService.getLoggedInUser();
    if (user) {
      this.customerService.getCustomerById(user.customerId).subscribe({
        next: (res) => {
          if (res.success) {
            this.customer = res.data;
            this.editForm.patchValue({
              customerName: res.data.customerName,
              email: res.data.email,
              phoneNumber: res.data.phoneNumber,
              address: res.data.address
            });
          }
        }
      });
    }
  }

  get f() { return this.editForm.controls; }

  startEditing(): void { this.editing = true; }
  cancelEditing(): void { this.editing = false; }

  onSave(): void {
    if (this.editForm.invalid) { this.editForm.markAllAsTouched(); return; }
    const user = this.authService.getLoggedInUser();
    if (!user) return;

    this.loading = true;
    this.customerService.updateCustomer(user.customerId, this.editForm.value).subscribe({
      next: (res) => {
        this.loading = false;
        if (res.success) {
          this.customer = res.data;
          this.editing = false;
          this.alertService.success('Profile updated successfully!');
        } else {
          this.alertService.error(res.message);
        }
      },
      error: (err) => {
        this.loading = false;
        this.alertService.error(err?.error?.message || 'Update failed. Please try again.');
      }
    });
  }
}
