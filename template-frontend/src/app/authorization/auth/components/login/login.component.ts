import { CommonModule } from '@angular/common';
import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { Router } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { LoginDTO } from '../../model/customer.dto';
import { AuthService } from '../../service/auth.service';
import { ValidateForm } from '../utils/validation-message.utils';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule,
  ],
})
export class LoginComponent implements OnInit, OnDestroy {
  constructor(
    private formBuilder: FormBuilder,
    private authService: AuthService
  ) {}

  router = inject(Router);

  form!: FormGroup;
  hidePassword: boolean = true;

  // Unsubscribe
  private _destroyed = new Subject<void>();

  ngOnDestroy(): void {
    this._destroyed.next();
    this._destroyed.complete();
  }

  ngOnInit(): void {
    this.buildForm();
  }

  buildForm() {
    this.form = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]],
    });
  }

  signIn() {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;

    const loginData: LoginDTO = {
      email: this.form.controls['email'].value,
      password: this.form.controls['password'].value,
    };

    this.authService
      .customerLogin(loginData)
      .pipe(takeUntil(this._destroyed))
      .subscribe({
        next: (response) => {
          localStorage.setItem('token', response?.token);
          this.router.navigate(['/template-menu']);
        },
      });
  }

  getError(controlName: string) {
    const validation = ValidateForm(this.form, controlName);
    if (validation) return validation;
    return;
  }
}
