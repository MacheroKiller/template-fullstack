import { Component, OnInit } from '@angular/core';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-generic-card',
  templateUrl: './generic-card.component.html',
  styleUrls: ['./generic-card.component.scss'],
  imports: [MatCardModule],
})
export class GenericCardComponent implements OnInit {
  constructor() {}

  ngOnInit() {}
}
