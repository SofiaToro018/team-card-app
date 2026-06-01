// src/app/services/service.spec.ts

import { TestBed } from '@angular/core/testing';
import { DeveloperService } from './service';

describe('DeveloperService', () => {
  let service: DeveloperService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DeveloperService);
  });

  it('debe crear el servicio', () => {
    expect(service).toBeTruthy();
  });

  it('debe retornar 2 desarrolladores', () => {
    const devs = service.getDevelopers();
    expect(devs.length).toBe(2);
  });

  it('el primer desarrollador debe ser Santiago', () => {
    const devs = service.getDevelopers();
    expect(devs[0].name).toBe('Santiago Martínez Serna');
  });

  it('el segundo desarrollador debe ser Laura', () => {
    const devs = service.getDevelopers();
    expect(devs[1].name).toBe('Laura Sofía Toro García');
  });

  it('todos los desarrolladores deben tener habilidades', () => {
    const devs = service.getDevelopers();
    devs.forEach(dev => {
      expect(dev.skills.length).toBeGreaterThan(0);
    });
  });
});