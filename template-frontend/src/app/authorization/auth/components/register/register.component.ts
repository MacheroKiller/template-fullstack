import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit, output } from '@angular/core';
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
import { MatSnackBar } from '@angular/material/snack-bar';
import { Subject, takeUntil } from 'rxjs';
import { CustomerDTO } from '../../model/customer.dto';
import { AuthService } from '../../service/auth.service';
import { ValidateForm } from '../utils/validation-message.utils';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss'],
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
export class RegisterComponent implements OnInit, OnDestroy {
  constructor(
    private formBuilder: FormBuilder,
    private authService: AuthService,
    private snackBar: MatSnackBar
  ) {}

  form!: FormGroup;
  hidePassword: boolean = true;
  hideConfirmPassword: boolean = true;
  // Unsuscribe
  private _destroyed = new Subject<void>();

  ngOnDestroy(): void {
    this._destroyed.next();
    this._destroyed.complete();
  }

  ngOnInit(): void {
    this.buildForm();
  }

  registrationCompleted = output<boolean>();

  buildForm() {
    this.form = this.formBuilder.group({
      username: ['', [Validators.required, Validators.minLength(5)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', [Validators.required, Validators.minLength(8)]],
    });
    this.form.controls['confirmPassword'].setErrors({
      passwordDismatch: true,
    });
    this.form.controls['confirmPassword'].hasError('passwordDismatch');
  }

  signUp() {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    const customerDTO: CustomerDTO = {
      email: this.form?.controls['email'].value,
      password: this.form?.controls['password'].value,
      username: this.form?.controls['username'].value,
    };
    this.authService
      .customerRegistration(customerDTO)
      .pipe(takeUntil(this._destroyed))
      .subscribe({
        next: () => {
          this.snackBar.open('Registration complete!', 'X', {
            horizontalPosition: 'end',
            verticalPosition: 'top',
            duration: 3000,
          });
          this.registrationCompleted.emit(true);
          this.buildForm();
        },
      });
  }

  getError(controlName: string) {
    const validation = ValidateForm(this.form, controlName);
    if (validation) return validation;
    return;
  }
}
