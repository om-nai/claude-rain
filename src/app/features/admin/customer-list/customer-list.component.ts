import { Component, OnInit } from '@angular/core';
import { CustomerService } from '../../../core/services/customer.service';
import { AlertService } from '../../../core/services/alert.service';
import { Customer } from '../../../models/customer.model';

@Component({
  selector: 'app-customer-list',
  templateUrl: './customer-list.component.html'
})
export class CustomerListComponent implements OnInit {
  customers: Customer[] = [];
  filtered: Customer[] = [];
  loading = false;
  searchTerm = '';
  deactivatingId: number | null = null;
  customerToDeactivate: Customer | null = null;

  constructor(
    private customerService: CustomerService,
    private alertService: AlertService
  ) {}

  ngOnInit(): void { this.loadCustomers(); }

  loadCustomers(): void {
    this.loading = true;
    this.customerService.getAllCustomers().subscribe({
      next: (res) => {
        this.loading = false;
        this.customers = res.success ? res.data : [];
        this.applySearch();
      },
      error: () => { this.loading = false; }
    });
  }

  applySearch(): void {
    const term = this.searchTerm.toLowerCase();
    this.filtered = this.customers.filter(c =>
      c.customerName.toLowerCase().includes(term) ||
      c.email.toLowerCase().includes(term) ||
      c.phoneNumber.includes(term)
    );
  }

  openDeactivateModal(customer: Customer): void {
    this.customerToDeactivate = customer;
  }

  confirmDeactivate(): void {
    if (!this.customerToDeactivate) return;
    this.deactivatingId = this.customerToDeactivate.customerId;

    this.customerService.deactivateCustomer(this.customerToDeactivate.customerId).subscribe({
      next: (res) => {
        this.deactivatingId = null;
        this.customerToDeactivate = null;
        if (res.success) {
          this.alertService.success('Customer deactivated successfully.');
          this.loadCustomers();
        } else {
          this.alertService.error(res.message);
        }
      },
      error: (err) => {
        this.deactivatingId = null;
        this.customerToDeactivate = null;
        this.alertService.error(err?.error?.message || 'Deactivation failed.');
      }
    });
  }
}
