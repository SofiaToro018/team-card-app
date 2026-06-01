// src/app/components/developer-card/developer-card.component.ts

import { Component, Input } from '@angular/core';
import { Developer } from '../../models/model';

@Component({
  selector: 'app-developer-card',
  standalone: true,
  imports: [],
  templateUrl: './developer-card.component.html',
  //styleUrls: ['./developer-card.component.css']
})
export class DeveloperCardComponent {
  @Input() developer!: Developer;
}