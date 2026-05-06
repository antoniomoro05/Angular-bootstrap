import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-inner">
          <span class="footer-brand">Antonio.</span>
          <span class="footer-copy">&copy; {{ currentYear }}</span>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .site-footer {
      padding: 32px 0;
      border-top: 1px solid var(--border);
    }

    .footer-inner {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .footer-brand {
      font-weight: 800;
      font-size: 1.1rem;
    }

    .footer-copy {
      font-size: 0.82rem;
      color: var(--text-muted);
    }
  `]
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
}
