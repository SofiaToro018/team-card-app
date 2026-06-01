// src/app/services/developer.service.ts

import { Injectable } from '@angular/core';
import { Developer } from '../models/model';

@Injectable({
  providedIn: 'root'
})
export class DeveloperService {

  private developers: Developer[] = [
    {
      id: 1,
      name: 'Santiago Martínez Serna',
      role: 'Full Stack Developer',
      description: 'Apasionado por construir soluciones completas, desde el backend robusto hasta interfaces de usuario intuitivas. Siempre aprendiendo nuevas tecnologías.',
      skills: ['Angular', 'Node.js', 'Spring Boot', 'PostgreSQL', 'Docker'],
      github: 'https://github.com/SantyMsss',
      linkedin: 'https://www.linkedin.com/in/santiago-martinez-serna-7ba63227b/?_l=es_ES',
      email: 'santiago@email.com',
      avatarInitials: 'SM'
    },
    {
      id: 2,
      name: 'Laura Sofía Toro García',
      role: 'Frontend Developer',
      description: 'Especialista en crear experiencias de usuario atractivas y accesibles. Le encanta transformar diseños en código limpio y funcional.',
      skills: ['Angular', 'React', 'TypeScript', 'CSS/SCSS', 'Figma'],
      github: 'https://github.com/SofiaToro018',
      linkedin: 'https://www.linkedin.com/in/laura-toro-garcia-09b8b427b/?_l=es_ES',
      email: 'sofia@email.com',
      avatarInitials: 'LT'
    }
  ];

  getDevelopers(): Developer[] {
    return this.developers;
  }
}