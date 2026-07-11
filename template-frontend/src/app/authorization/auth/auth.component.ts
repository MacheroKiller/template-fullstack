import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatTabsModule } from '@angular/material/tabs';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';

@Component({
  selector: 'app-auth',
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.scss'],
  imports: [
    CommonModule,
    MatCardModule,
    MatTabsModule,
    LoginComponent,
    RegisterComponent,
  ],
})
export class AuthComponent implements OnInit {
  constructor() {}

  // Tab by defualt
  selectedIndex: number = 0;

  ngOnInit() {
    localStorage.removeItem('token');
  }
}
