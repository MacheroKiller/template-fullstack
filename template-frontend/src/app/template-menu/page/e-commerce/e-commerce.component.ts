import { ViewportScroller } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  ElementRef,
  inject,
  OnDestroy,
  OnInit,
  ViewChild,
} from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { debounceTime, Subject, takeUntil } from 'rxjs';
import { GenericCardComponent } from '../../../shared/components/generic-card/generic-card.component';
import { searchPlaceholder } from './constants/search-placheholder';

@Component({
  selector: 'app-e-commerce',
  templateUrl: './e-commerce.component.html',
  styleUrls: ['./e-commerce.component.scss'],
  imports: [
    ReactiveFormsModule,
    MatInputModule,
    MatFormFieldModule,
    MatIconModule,
    FormsModule,
    GenericCardComponent,
  ],
})
export class ECommerceComponent implements OnInit, AfterViewInit, OnDestroy {
  constructor() {}

  // Injections
  cdr = inject(ChangeDetectorRef);
  scroller = inject(ViewportScroller);

  @ViewChild('target') target!: ElementRef;

  /**
   * Header button list to config
   */
  buttonHeaderList: any[] = [
    {
      name: 'Home',
    },
    {
      name: 'Tecnology',
    },
    {
      name: 'Accessories',
    },
  ];

  inputControl = new FormControl();
  currentPlaceholder = '';
  index = 0;

  // Unsuscribe
  private _destroyed = new Subject<void>();

  ngOnDestroy(): void {
    this._destroyed.next();
    this._destroyed.complete();
  }

  ngOnInit() {
    this.typeWriterPlaceholder();
  }

  ngAfterViewInit(): void {
    this.inputControl.valueChanges
      .pipe(debounceTime(300), takeUntil(this._destroyed))
      .subscribe((value) => {
        console.log('Valor final', value);
      });
  }

  typeWriterPlaceholder() {
    const message =
      searchPlaceholder[Math.floor(Math.random() * searchPlaceholder.length)];

    const clearPlaceholder = (callback: () => void) => {
      let index = this.currentPlaceholder.length;
      const interval = setInterval(() => {
        this.currentPlaceholder = this.currentPlaceholder.slice(0, -1);
        this.cdr.detectChanges();
        index--;

        if (index <= 0) {
          clearInterval(interval);
          callback();
        }
      }, 100);
    };

    const writePlaceholder = (text: string, callback: () => void) => {
      let index = 0;
      const interval = setInterval(() => {
        this.currentPlaceholder += text[index];
        this.cdr.detectChanges();
        index++;

        if (index >= text.length) {
          clearInterval(interval);
          callback();
        }
      }, 100);
    };

    const cycle = () => {
      clearPlaceholder(() => {
        writePlaceholder(message, () => {
          setTimeout(() => {
            this.typeWriterPlaceholder();
          }, 1000);
        });
      });
    };

    cycle();
  }

  scrollEvent() {
    this.target.nativeElement.scrollIntoView({ behavior: 'smooth' });
  }

  test(event: Event) {
    console.log(event);
  }
}
