import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import {
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  inject,
  OnDestroy,
  OnInit,
} from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { ActivatedRoute, Router } from '@angular/router';
import { TemplateMenuDTO } from './model/template-menu.dto';
import { TemplateMenuService } from './service/template-menu.service';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-template-menu',
  templateUrl: './template-menu.component.html',
  styleUrls: ['./template-menu.component.scss'],
  imports: [CommonModule, MatIconModule, MatButtonModule],
})
export class TemplateMenuComponent implements AfterViewInit, OnDestroy {
  constructor(private templateMenuService: TemplateMenuService) {}

  // Dependencies
  route = inject(ActivatedRoute);
  router = inject(Router);
  cdr = inject(ChangeDetectorRef);
  templateMenuList: TemplateMenuDTO[] = [];
  showMenu: boolean = true;

  ngAfterViewInit(): void {
    this.templateMenuService
      .getAllTemplateMenu()
      .pipe(takeUntil(this._destroyed))
      .subscribe({
        next: (response) => {
          this.templateMenuList = response;
          this.cdr.detectChanges();
        },
      });
  }

  // Unsubscribe
  private _destroyed = new Subject<void>();

  ngOnDestroy(): void {
    this._destroyed.next();
    this._destroyed.complete();
  }

  test() {
    console.log(this.templateMenuList);
  }

  goToMenu(path: string) {
    if (path === '') return;
    this.router.navigate([path], { relativeTo: this.route });
  }

  closeSession() {
    localStorage.removeItem('token');
    this.router.navigate(['/']);
  }
}
