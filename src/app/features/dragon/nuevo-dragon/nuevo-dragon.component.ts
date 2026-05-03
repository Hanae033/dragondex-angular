import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';     // ← para [(ngModel)]
import { CommonModule } from '@angular/common';   // ← para *ngIf
import { DragonService, Dragon } from '../../../core/dragon.service';

@Component({
  selector: 'app-nuevo-dragon',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './nuevo-dragon.component.html',
  styleUrls: ['./nuevo-dragon.component.css']
})
export class NuevoDragonComponent {

  @Output() cerrado = new EventEmitter<void>();

  dragon: Dragon = { nombre: '', tipo: '', poder: 1 };
  guardando = false;
  errorMensaje = '';

  constructor(private dragonService: DragonService) {}

  guardar(): void {
    // Validación frontend
    if (!this.dragon.nombre.trim()) { this.errorMensaje = 'El nombre es obligatorio'; return; }
    if (!this.dragon.tipo)          { this.errorMensaje = 'El tipo es obligatorio'; return; }
    if (!this.dragon.poder || this.dragon.poder < 1) { this.errorMensaje = 'El poder debe ser al menos 1'; return; }

    this.errorMensaje = '';
    this.guardando = true;

    this.dragonService.addDragon(this.dragon).subscribe({
      next: () => { this.guardando = false; this.cerrado.emit(); },
      error: () => { this.guardando = false; this.errorMensaje = 'Error al guardar. ¿Backend corriendo?'; }
    });
  }

  cancelar(): void { this.cerrado.emit(); }
}