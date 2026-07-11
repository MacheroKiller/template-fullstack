import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { CustomerDTO, LoginDTO } from '../model/customer.dto';
import { catchError, tap, throwError } from 'rxjs';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  constructor(private http: HttpClient, private snackBar: MatSnackBar) {}

  path: string = 'http://localhost:8080/api';

  customerRegistration(customer: CustomerDTO) {
    return this.http.post(`${this.path}/auth/register`, customer).pipe(
      catchError((error) => {
        this.snackBar.open('Email is already in use', 'X', {
          horizontalPosition: 'end',
          verticalPosition: 'top',
          duration: 3000,
        });
        return throwError(() => error);
      })
    );
  }

  customerLogin(loginData: LoginDTO) {
    return this.http.post<any>(`${this.path}/auth/login`, loginData).pipe(
      catchError((error) => {
        this.snackBar.open('Incorrect username or password.', 'X', {
          horizontalPosition: 'end',
          verticalPosition: 'top',
          duration: 3000,
        });
        return throwError(() => error);
      })
    );
  }
}
