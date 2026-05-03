/// <reference types="jasmine" />
import { TestBed, ComponentFixture } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { DragonDexPageComponent } from './dragon-dex-page.component';

describe('DragonDexPageComponent', () => {
  let component: DragonDexPageComponent;
  let fixture: ComponentFixture<DragonDexPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DragonDexPageComponent],
      providers: [provideHttpClient()], // ← necesario porque usa DragonService → HttpClient
    }).compileComponents();

    fixture   = TestBed.createComponent(DragonDexPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => { expect(component).toBeTruthy(); });
});