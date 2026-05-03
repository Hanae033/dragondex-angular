/// <reference types="jasmine" />
import { TestBed } from '@angular/core/testing';
import {
  HttpClientTestingModule,
  HttpTestingController
} from '@angular/common/http/testing';
import { DragonService, Dragon } from './dragon.service';

const mockDragons: Dragon[] = [
  { id: 1, nombre: 'Drogon',  tipo: 'Fuego', poder: 95 },
  { id: 2, nombre: 'Saphira', tipo: 'Hielo', poder: 92 },
];

// ⚠️ Copia EXACTAMENTE la URL de dragon.service.ts
const API_URL = 'http://127.0.0.1:8000/api/dragons';

describe('DragonService', () => {
  let service: DragonService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [DragonService],
    });

    service  = TestBed.inject(DragonService);
    httpMock = TestBed.inject(HttpTestingController);

    // ⚠️ El constructor llama loadDragons() automáticamente.
    // Hay que responder esa petición inicial o afterEach.verify() fallará
    httpMock.expectOne(API_URL).flush([]);
  });

  afterEach(() => { httpMock.verify(); });

  it('debería crearse correctamente', () => {
    expect(service).toBeTruthy();
  });

  it('debería obtener la lista de dragones', () => {
    service.getDragons().subscribe(lista => {
      expect(lista.length).toBe(2);
      expect(lista[0].nombre).toBe('Drogon');
    });

    const req = httpMock.expectOne(API_URL);
    expect(req.request.method).toBe('GET');
    req.flush(mockDragons);
  });

  it('debería añadir un dragón correctamente', () => {
    const nuevo: Dragon     = { nombre: 'Thorn', tipo: 'Fuego', poder: 88 };
    const respuesta: Dragon = { id: 3, ...nuevo };

    service.addDragon(nuevo).subscribe(creado => {
      expect(creado.id).toBe(3);
      expect(creado.nombre).toBe('Thorn');
    });

    const req = httpMock.expectOne(API_URL);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(nuevo);
    req.flush(respuesta);
  });

  it('debería eliminar un dragón por ID', () => {
    service.deleteDragon(1).subscribe(res => expect(res).toBeTruthy());

    const req = httpMock.expectOne(`${API_URL}/1`);
    expect(req.request.method).toBe('DELETE');
    req.flush({ message: 'Eliminado.' });
  });

  it('debería manejar lista vacía sin errores', () => {
    service.getDragons().subscribe(lista => {
      expect(lista.length).toBe(0);
    });
    httpMock.expectOne(API_URL).flush([]);
  });

  it('debería manejar error 500 del servidor', () => {
    service.getDragons().subscribe({
      next: () => fail('No debería llegar aquí'),
      error: (err) => expect(err.status).toBe(500),
    });
    httpMock.expectOne(API_URL).flush('Error', { status: 500, statusText: 'Server Error' });
  });

  it('debería manejar error 404 al eliminar ID inexistente', () => {
    service.deleteDragon(9999).subscribe({
      next: () => fail('No debería llegar aquí'),
      error: (err) => expect(err.status).toBe(404),
    });
    httpMock.expectOne(`${API_URL}/9999`).flush('Not found', { status: 404, statusText: 'Not Found' });
  });

  it('debería manejar error 422 de validación', () => {
    const invalido = { nombre: '', tipo: '', poder: -1 } as Dragon;

    service.addDragon(invalido).subscribe({
      next: () => fail('No debería llegar aquí'),
      error: (err) => expect(err.status).toBe(422),
    });

    const req = httpMock.expectOne(API_URL);
    req.flush({ message: 'Invalid', errors: {} }, { status: 422, statusText: 'Unprocessable Entity' });
  });

});