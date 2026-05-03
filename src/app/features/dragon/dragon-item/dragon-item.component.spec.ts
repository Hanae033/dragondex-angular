/// <reference types="jasmine" />
import { TestBed, ComponentFixture } from '@angular/core/testing';
import { DragonItemComponent } from './dragon-item.component';
import { Dragon } from '../../../core/dragon.service';

describe('DragonItemComponent', () => {
  let component: DragonItemComponent;
  let fixture: ComponentFixture<DragonItemComponent>;

  const mockDragon: Dragon = { id: 1, nombre: 'Drogon', tipo: 'Fuego', poder: 95 };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DragonItemComponent],
      // DragonItem NO usa HttpClient → no necesita provideHttpClient()
    }).compileComponents();

    fixture   = TestBed.createComponent(DragonItemComponent);
    component = fixture.componentInstance;
    component.dragon = mockDragon; // ← OBLIGATORIO asignar @Input ANTES de detectChanges
    fixture.detectChanges();
  });

  it('should create', () => { expect(component).toBeTruthy(); });

  it('debería mostrar el nombre', () => {
    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('Drogon');
  });

  it('debería emitir id al eliminar', () => {
    spyOn(component.eliminar, 'emit');
    component.onEliminar();
    expect(component.eliminar.emit).toHaveBeenCalledWith(1);
  });
});