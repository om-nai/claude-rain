import { Component } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { AlertService } from '../../../core/services/alert.service';

const PASSWORD_RULES: { label: string; test: (value: string) => boolean }[] = [
  { label: 'At least 1 uppercase letter (A–Z)', test: (v) => /[A-Z]/.test(v) },
  { label: 'At least 1 lowercase letter (a–z)', test: (v) => /[a-z]/.test(v) },
  { label: 'At least 1 number (0–9)', test: (v) => /[0-9]/.test(v) },
  { label: 'At least 1 special character (!@#$%^&*()_+-=[]{}|;\':",.<>?/~`)', test: (v) => /[^A-Za-z0-9]/.test(v) },
  { label: 'Minimum 8 characters', test: (v) => v.length >= 8 }
];

function passwordStrengthValidator(control: AbstractControl): ValidationErrors | null {
  const v = (control?.value || '') as string;
  if (!v) return null;
  const allMet = PASSWORD_RULES.every((r) => r.test(v));
  return allMet ? null : { passwordStrength: true };
}

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html'
})
export class RegisterComponent {
  readonly passwordRules = PASSWORD_RULES;
  registerForm: FormGroup;
  loading = false;
  showPassword = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private alertService: AlertService,
    private router: Router
  ) {
    this.registerForm = this.fb.group({
      customerName: ['', [Validators.required, Validators.pattern('^[a-zA-Z ]+$')]],
      email: ['', [Validators.required, Validators.email]],
      phoneNumber: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      address: ['', Validators.required],
      password: ['', [Validators.required, Validators.minLength(8), passwordStrengthValidator]]
    });
  }

  get f() { return this.registerForm.controls; }

  get passwordValue(): string {
    return (this.registerForm.get('password')?.value || '') as string;
  }

  get passwordRulesStatus(): { label: string; met: boolean }[] {
    const v = this.passwordValue;
    return PASSWORD_RULES.map((r) => ({ label: r.label, met: r.test(v) }));
  }

  get allPasswordRulesMet(): boolean {
    return this.passwordRulesStatus.every((r) => r.met);
  }

  get showPasswordChecklist(): boolean {
    return this.passwordValue.length > 0;
  }

  onSubmit(): void {
    if (this.registerForm.invalid) { this.registerForm.markAllAsTouched(); return; }
    this.loading = true;
    this.authService.register(this.registerForm.value).subscribe({
      next: (res) => {
        this.loading = false;
        if (res.success) {
          this.alertService.success('Registration successful! Please login.');
          this.router.navigate(['/login']);
        } else {
          this.alertService.error(res.message);
        }
      },
      error: (err) => {
        this.loading = false;
        this.alertService.error(err?.error?.message || 'Registration failed. Please try again.');
      }
    });
  }
}
