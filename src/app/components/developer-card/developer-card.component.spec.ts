// src/app/components/developer-card/developer-card.component.spec.ts

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DeveloperCardComponent } from './developer-card.component';
import { Developer } from '../../models/model';

describe('DeveloperCardComponent', () => {
  let component: DeveloperCardComponent;
  let fixture: ComponentFixture<DeveloperCardComponent>;

  const mockDeveloper: Developer = {
    id: 1,
    name: 'Santiago Martínez Serna',
    role: 'Full Stack Developer',
    description: 'Desarrollador apasionado.',
    skills: ['Angular', 'Node.js'],
    github: 'https://github.com/santiago',
    avatarInitials: 'SM'
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeveloperCardComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(DeveloperCardComponent);
    component = fixture.componentInstance;
    component.developer = mockDeveloper;
    fixture.detectChanges();
  });

  it('debe crear el componente', () => {
    expect(component).toBeTruthy();
  });

  it('debe mostrar el nombre del desarrollador', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.card-name')?.textContent).toContain('Santiago Martínez Serna');
  });

  it('debe mostrar el rol del desarrollador', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.card-role')?.textContent).toContain('Full Stack Developer');
  });

  it('debe mostrar las iniciales en el avatar', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.card-avatar span')?.textContent).toContain('SM');
  });

  it('debe renderizar las habilidades', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const badges = compiled.querySelectorAll('.skill-badge');
    expect(badges.length).toBe(2);
  });
});