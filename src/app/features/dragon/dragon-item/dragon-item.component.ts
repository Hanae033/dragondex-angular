import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Dragon } from '../../../core/dragon.service';

@Component({
  selector: 'app-dragon-item',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dragon-item.component.html',
  styleUrls: ['./dragon-item.component.css']
})
export class DragonItemComponent {

  @Input() dragon!: Dragon;

  // Emite el id al componente padre cuando se pulsa Eliminar
  @Output() eliminar = new EventEmitter<number>();

  onEliminar(): void {
    if (this.dragon.id !== undefined) {
      this.eliminar.emit(this.dragon.id);
    }
  }
}
