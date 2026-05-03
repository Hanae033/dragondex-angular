import { Component } from '@angular/core';
import { DragonDexPageComponent } from './features/dragon/dragon-dex-page/dragon-dex-page.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [DragonDexPageComponent],
  template: `<app-dragon-dex-page></app-dragon-dex-page>`
})
export class AppComponent {}