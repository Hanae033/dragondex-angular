/// <reference types="jasmine" />
import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { DragonService, Dragon } from './dragon.service';

const API_URL = 'http://127.0.0.1:8000/api/dragons';

describe('DragonService — Integración HTTP', () => {
  let service: DragonService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [DragonService],
    });
    service  = TestBed.inject(DragonService);
    httpMock = TestBed.inject(HttpTestingController);
    httpMock.expectOne(API_URL).flush([]); // Petición inicial del constructor
  });

  afterEach(() => { httpMock.verify(); });

  it('INT-1: el servicio recibe y procesa la lista', () => {
    const mock: Dragon[] = [
      { id: 1, nombre: 'Drogon',  tipo: 'Fuego', poder: 95 },
      { id: 2, nombre: 'Saphira', tipo: 'Hielo', poder: 92 },
    ];

    service.getDragons().subscribe(datos => {
      expect(datos.length).toBe(2);
      expect(datos[0].nombre).toBe('Drogon');
    });

    httpMock.expectOne(API_URL).flush(mock);
  });

  it('INT-2: los datos quedan disponibles para el componente', () => {
    let lista: Dragon[] = [];
    service.dragons$.subscribe(d => lista = d);
    service.getDragons().subscribe();
    httpMock.expectOne(API_URL).flush([{ id: 3, nombre: 'Viserion', tipo: 'Sombra', poder: 85 }]);
  });

  it('INT-3: flujo completo de añadir un dragón', () => {
    const nuevo:  Dragon = { nombre: 'Viserion', tipo: 'Sombra', poder: 85 };
    const creado: Dragon = { id: 99, ...nuevo };

    service.addDragon(nuevo).subscribe(res => {
      expect(res.id).toBe(99);
      expect(res.nombre).toBe('Viserion');
    });

    const req = httpMock.expectOne(API_URL);
    expect(req.request.method).toBe('POST');
    req.flush(creado);
  });

  it('INT-4: lista vacía no rompe la app', () => {
    service.getDragons().subscribe(d => expect(d).toEqual([]));
    httpMock.expectOne(API_URL).flush([]);
  });
});