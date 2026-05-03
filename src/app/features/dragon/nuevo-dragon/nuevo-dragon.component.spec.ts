/// <reference types="jasmine" />
import { TestBed, ComponentFixture } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { NuevoDragonComponent } from './nuevo-dragon.component';

describe('NuevoDragonComponent', () => {
  let component: NuevoDragonComponent;
  let fixture: ComponentFixture<NuevoDragonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NuevoDragonComponent],
      providers: [provideHttpClient()],
    }).compileComponents();

    fixture   = TestBed.createComponent(NuevoDragonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => { expect(component).toBeTruthy(); });
});