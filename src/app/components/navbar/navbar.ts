import { Component, HostListener, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <nav class="navbar navbar-expand-lg fixed-top" [class.scrolled]="isScrolled()">
      <div class="container">
        <a class="navbar-brand" href="#hero" [textContent]="brand"></a>
        <button class="navbar-toggler" type="button" (click)="toggleMenu()" [attr.aria-expanded]="menuOpen()">
          <i class="bi" [class.bi-list]="!menuOpen()" [class.bi-x-lg]="menuOpen()"></i>
        </button>
        <div class="collapse navbar-collapse" [class.show]="menuOpen()">
          <ul class="navbar-nav ms-auto">
            @for (item of navItems; track item.id) {
              <li class="nav-item">
                <a class="nav-link" [href]="item.href" (click)="closeMenu()" [id]="item.id">{{ item.label }}</a>
              </li>
            }
          </ul>
        </div>
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      padding: 16px 0;
      background: rgba(250, 250, 250, 0.85);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      transition: box-shadow 0.3s;
      font-family: 'Ubuntu', 'Google Sans', 'Montserrat', 'Roboto', sans-serif;
    }

    .navbar.scrolled {
      box-shadow: 0 1px 0 var(--border);
    }

    .navbar-brand {
      font-weight: 800;
      font-size: 1.35rem;
      color: var(--text) !important;
      letter-spacing: -0.5px;
    }

    .nav-link {
      color: var(--text-muted) !important;
      font-weight: 500;
      font-size: 0.9rem;
      padding: 8px 16px !important;
      transition: color 0.2s;
    }

    .nav-link:hover {
      color: var(--text) !important;
    }

    .navbar-toggler {
      border: none;
      padding: 4px;
      background: none;
      font-size: 1.4rem;
      color: var(--text);
    }

    .navbar-toggler:focus {
      box-shadow: none;
    }

    @media (max-width: 991px) {
      .navbar-collapse.show {
        padding: 16px 0;
      }
    }
  `]
})
export class NavbarComponent {
  brand = '</Antonio>';
  isScrolled = signal(false);
  menuOpen = signal(false);

  navItems = [
    { label: 'Sobre mí', href: '#sobre-mi', id: 'nav-about' },
    { label: 'Habilidades', href: '#habilidades', id: 'nav-skills' },


  ];

  @HostListener('window:scroll')
  onScroll() {
    this.isScrolled.set(window.scrollY > 50);
  }

  toggleMenu() {
    this.menuOpen.update(v => !v);
  }

  closeMenu() {
    this.menuOpen.set(false);
  }
}
