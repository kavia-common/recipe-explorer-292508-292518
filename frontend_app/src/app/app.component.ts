import { Component } from '@angular/core';
import { Router, RouterModule, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './components/header/header.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterModule, RouterOutlet, HeaderComponent],
  template: `
    <a class="skip-to-content" href="#main">Skip to content</a>
    <div class="app-shell">
      <app-header (home)="goHome()"></app-header>
      <main id="main" class="content" role="main">
        <router-outlet />
      </main>
      <footer class="footer">
        <span>© {{ year }} Recipe Explorer</span>
      </footer>
    </div>
  `,
  styles: [`
    :host, .app-shell { display: block; min-height: 100vh; background: #f9fafb; }
    .content { max-width: 1280px; margin: 0 auto; padding-bottom: 24px; }
    .footer {
      border-top: 1px solid rgba(17,24,39,0.08);
      color: #6B7280; font-size: 12px; text-align: center; padding: 16px 0; margin-top: 24px;
    }
    .skip-to-content {
      position: absolute;
      left: -9999px;
      top: auto;
      width: 1px;
      height: 1px;
      overflow: hidden;
    }
    .skip-to-content:focus {
      position: static; width: auto; height: auto; background: #fff; padding: 4px 8px; border-radius: 6px; border: 1px solid rgba(17,24,39,0.12);
      box-shadow: 0 0 0 3px rgba(37,99,235,0.25);
    }
  `]
})
export class AppComponent {
  year = new Date().getFullYear();

  constructor(private router: Router) {}

  goHome() {
    this.router.navigateByUrl('/');
  }
}
