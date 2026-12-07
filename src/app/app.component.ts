import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { AuthService } from './services/auth.service';
import { AppMenuComponent } from "./app.menu.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    AppMenuComponent
  ],
  template: `
    <div class="app-shell">
      <app-menu *ngIf="authService.isAuthenticated()"></app-menu>
      <main class="app-content" [class.full-width]="!authService.isAuthenticated()">
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styles: [`
    .app-shell { display: flex; min-height: 100dvh; background: #f6fdf7; }
    .app-content { flex: 1 1 auto; min-width: 0; padding: 1rem; overflow: auto; }
    .app-content.full-width { padding: 0; }
    @media (max-width: 768px) {
      .app-shell { display: block; }
      .app-content { padding: 0.75rem; overflow: visible; }
      .app-content.full-width { padding: 0; }
    }
  `]
})
export class AppComponent {
  authService = inject(AuthService);
}
