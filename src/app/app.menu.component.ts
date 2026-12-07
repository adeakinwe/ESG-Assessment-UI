import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { PanelMenuModule } from 'primeng/panelmenu';
import { AuthService } from './services/auth.service';

@Component({
  standalone: true,
  selector: 'app-menu',
  imports: [PanelMenuModule, RouterModule],
  template: `
    <div class="sidebar-menu">
      <div class="menu-header">
        <span class="menu-brand"><i class="pi pi-leaf"></i> ESG</span>
        <button class="menu-toggle" type="button" (click)="menuOpen = !menuOpen"
          [attr.aria-expanded]="menuOpen" aria-label="Toggle navigation">
          <i class="pi" [class.pi-times]="menuOpen" [class.pi-bars]="!menuOpen"></i>
        </button>
        <button class="logout-bell-btn" type="button" (click)="logout()">
          <i class="pi pi-bell"></i>
          <span>Logout</span>
        </button>
      </div>
      <div class="menu-links" [class.menu-open]="menuOpen">
        <p-panelMenu [model]="items" styleClass="green-menu"></p-panelMenu>
      </div>
    </div>
  `,
  styles: [`
    .sidebar-menu {
      width: 250px;
      min-height: 100dvh;
      background-color: #e8f5e9; /* light green background */
      padding-top: 1rem;
      box-shadow: 2px 0 5px rgba(0,0,0,0.1);
      display: flex;
      flex-direction: column;
    }

    .menu-header {
      padding: 1rem;
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }

    .menu-brand { display: none; color: #145a32; font-weight: 800; font-size: 1.1rem; }
    .menu-toggle { display: none; border: 0; background: transparent; color: #145a32; font-size: 1.25rem; padding: .5rem; cursor: pointer; }

    .logout-bell-btn {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.9rem 1.1rem;
      color: #ffffff;
      background: linear-gradient(135deg, #2e7d32, #43a047);
      border: none;
      border-radius: 999px;
      font-weight: 800;
      font-size: 1rem;
      box-shadow: 0 10px 25px rgba(46, 125, 50, 0.2);
      cursor: pointer;
      transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
    }

    .logout-bell-btn i {
      font-size: 1.2rem;
    }

    .logout-bell-btn:hover {
      transform: translateY(-1px);
      box-shadow: 0 12px 28px rgba(46, 125, 50, 0.25);
      background: linear-gradient(135deg, #43a047, #2e7d32);
    }

    .green-menu .p-panelmenu-header {
      background-color: #4caf50 !important; /* green header */
      color: #fff !important;
    }

    .green-menu .p-menuitem-link {
      color: #333;
    }

    .green-menu .p-menuitem-link:hover {
      background-color: #a5d6a7;
    }

    @media (max-width: 768px) {
      .sidebar-menu { width: 100%; min-height: 0; height: auto; padding-top: 0; box-shadow: 0 2px 8px rgba(0,0,0,.1); position: sticky; top: 0; z-index: 100; }
      .menu-header { padding: .5rem .75rem; justify-content: space-between; }
      .menu-brand, .menu-toggle { display: inline-flex; align-items: center; gap: .4rem; }
      .menu-toggle { margin-left: auto; }
      .logout-bell-btn { padding: .6rem .8rem; font-size: .875rem; box-shadow: none; }
      .logout-bell-btn i { font-size: 1rem; }
      .menu-links { display: none; border-top: 1px solid #c8e6c9; padding: .25rem 0 .5rem; }
      .menu-links.menu-open { display: block; }
    }
  `]
})
export class AppMenuComponent {
  constructor(private router: Router, private authService: AuthService) {}

  items = [
    { label: 'Dashboard', icon: 'pi pi-home', command: () => this.navigate('/dashboard') },
    { label: 'Credit Application', icon: 'pi pi-credit-card', command: () => this.navigate('/loan-application') },
    { label: 'ESG Assessment', icon: 'pi pi-pencil', command: () => this.navigate('/loan-applications') },
    // { label: 'ESG Checklist', icon: 'pi pi-globe', command: () => this.router.navigate(['/esg-checklist']) }
  ];
  menuOpen = false;

  navigate(path: string) {
    this.menuOpen = false;
    this.router.navigate([path]);
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
