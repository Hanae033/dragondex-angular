import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { DragonService, Dragon } from '../../../core/dragon.service';
import { DragonItemComponent } from '../dragon-item/dragon-item.component';
import { NuevoDragonComponent } from '../nuevo-dragon/nuevo-dragon.component';

@Component({
  selector: 'app-dragon-dex-page',
  standalone: true,
  imports: [
    CommonModule,            // *ngFor, *ngIf
    DragonItemComponent,     // <app-dragon-item>
    NuevoDragonComponent,    // <app-nuevo-dragon>
  ],
  templateUrl: './dragon-dex-page.component.html',
  styleUrls: ['./dragon-dex-page.component.css']
})
export class DragonDexPageComponent implements OnInit, OnDestroy {

  dragons: Dragon[] = [];
  mostrarModal = false;
  private sub!: Subscription;

  constructor(private dragonService: DragonService) {}

  ngOnInit(): void {
    this.sub = this.dragonService.dragons$.subscribe(lista => {
      this.dragons = lista;
    });
  }

  ngOnDestroy(): void { this.sub?.unsubscribe(); }

  abrirModal(): void  { this.mostrarModal = true;  }
  cerrarModal(): void { this.mostrarModal = false; }

  eliminarDragon(id: number): void {
    this.dragonService.deleteDragon(id).subscribe();
  }
}