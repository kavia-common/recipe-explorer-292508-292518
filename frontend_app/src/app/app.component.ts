import { Component } from '@angular/core';
import { Router, RouterModule, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './components/header/header.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterModule, RouterOutlet, HeaderComponent],
  template: `
    <div class="app-shell">
      <app-header (home)="goHome()"></app-header>
      <main class="content">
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
  `]
})
export class AppComponent {
  year = new Date().getFullYear();

  constructor(private router: Router) {}

  goHome() {
    this.router.navigateByUrl('/');
  }
}
