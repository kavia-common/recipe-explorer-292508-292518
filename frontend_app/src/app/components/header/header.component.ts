import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * App header with logo/title and optional action area.
 */
@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="app-header">
      <div class="brand" (click)="home.emit()" role="button" tabindex="0" aria-label="Go home" (keyup.enter)="home.emit()">
        <div class="logo">R</div>
        <div class="titles">
          <h1>Recipe Explorer</h1>
          <p>Discover, cook, enjoy</p>
        </div>
      </div>
      <nav class="actions">
        <ng-content></ng-content>
      </nav>
    </header>
  `,
  styles: [`
    .app-header {
      position: sticky;
      top: 0;
      z-index: 10;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 12px 20px;
      background: linear-gradient(135deg, rgba(37,99,235,0.08), #ffffff 60%);
      border-bottom: 1px solid rgba(17,24,39,0.08);
      box-shadow: 0 6px 16px rgba(0,0,0,0.06);
    }
    .brand {
      display: flex; align-items: center; gap: 12px; cursor: pointer;
    }
    .logo {
      width: 40px; height: 40px; border-radius: 12px;
      display: grid; place-items: center;
      color: #fff; font-weight: 700;
      background: linear-gradient(135deg, #2563EB, #3B82F6);
      box-shadow: 0 6px 16px rgba(37,99,235,0.35);
    }
    .titles h1 {
      margin: 0; font-size: 18px; color: #111827;
    }
    .titles p {
      margin: 0; font-size: 12px; color: #6B7280;
    }
    .actions { display: flex; align-items: center; gap: 10px; }
  `]
})
export class HeaderComponent {
  @Input() title = 'Recipe Explorer';
  @Output() home = new EventEmitter<void>();
}
