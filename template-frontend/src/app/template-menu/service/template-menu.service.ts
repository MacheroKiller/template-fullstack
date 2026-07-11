import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TemplateMenuDTO } from '../model/template-menu.dto';
import { catchError, throwError } from 'rxjs';
import { P } from '@angular/cdk/keycodes';

@Injectable({
  providedIn: 'root',
})
export class TemplateMenuService {
  constructor(private http: HttpClient, private snackBar: MatSnackBar) {}

  path: string = 'http://localhost:8080/api';

  getAllTemplateMenu() {
    return this.http
      .get<TemplateMenuDTO[]>(`${this.path}/template-menu/findAll`, {
        withCredentials: true,
      })
      .pipe(
        catchError((error) => {
          this.snackBar.open('Something went wrong.', 'X', {
            horizontalPosition: 'end',
            verticalPosition: 'top',
            duration: 3000,
          });
          return throwError(() => error);
        })
      );
  }
}
