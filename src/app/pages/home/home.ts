// src/app/pages/home/home.component.ts

import { Component, OnInit } from '@angular/core';
import { Developer } from '../../models/model';
import { DeveloperService } from '../../services/service';
import { DeveloperCardComponent } from '../../components/developer-card/developer-card.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [DeveloperCardComponent],
  templateUrl: './home.html',
  //styleUrls: ['./home.css']
})
export class HomeComponent implements OnInit {
  developers: Developer[] = [];
  currentYear = new Date().getFullYear();

  constructor(private developerService: DeveloperService) {}

  ngOnInit(): void {
    this.developers = this.developerService.getDevelopers();
  }
}

