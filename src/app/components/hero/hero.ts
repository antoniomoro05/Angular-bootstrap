import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: true,
  template: `
    <section id="hero" class="hero">
      <div class="container">
        <div class="hero-inner">
          <p class="hero-greeting">Hola, soy</p>
          <h1 class="hero-name">Antonio</h1>
          <p class="hero-role">Desarrollador Full-Stack</p>
          <p class="hero-desc">
            Creo aplicaciones web modernas, limpias y funcionales.
          </p>
          <div class="hero-actions">
            <a href="https://github.com" target="_blank" rel="noopener" class="btn-dark">
              <i class="bi bi-github"></i> GitHub
            </a>

          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .hero {
      padding-top: 160px;
      padding-bottom: 120px;
    }

    .hero-inner {
      max-width: 560px;
    }

    .hero-greeting {
      font-size: 1rem;
      color: var(--text-muted);
      margin-bottom: 4px;
    }

    .hero-name {
      font-size: 3.5rem;
      font-weight: 800;
      letter-spacing: -1.5px;
      line-height: 1.1;
      margin-bottom: 8px;
    }

    .hero-role {
      font-size: 1.25rem;
      color: var(--text-muted);
      font-weight: 500;
      margin-bottom: 20px;
    }

    .hero-desc {
      font-size: 1.05rem;
      color: var(--text-muted);
      line-height: 1.7;
      margin-bottom: 32px;
    }

    .hero-actions {
      display: flex;
      gap: 12px;
      flex-wrap: wrap;
    }

    @media (max-width: 576px) {
      .hero-name {
        font-size: 2.5rem;
      }
    }
  `]
})
export class HeroComponent {}
