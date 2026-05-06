import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  template: `
    <section id="sobre-mi">
      <div class="container">
        <p class="section-label">Sobre mí</p>
        <h2 class="section-heading">Un poco sobre quién soy</h2>
        <div class="row g-5">
          <div class="col-lg-7">
            <p class="about-text">
              Desarrollador web con formación en Sistemas Microinformáticos y Redes
              y en Desarrollo de Aplicaciones Web. Trabajo principalmente con Angular,
              TypeScript y tecnologías frontend, aunque también me manejo con backend
              y bases de datos. Siempre buscando mejorar y aprender cosas nuevas,
              con ganas de aportar en proyectos reales.
            </p>
          </div>
          <div class="col-lg-5">
            <div class="info-list">
              <div class="info-row">
                <span class="info-label">Ubicación</span>
                <span class="info-value">España</span>
              </div>
              <div class="info-row">
                <span class="info-label">Idiomas</span>
                <span class="info-value">Español, Inglés</span>
              </div>
              <div class="info-row">
                <span class="info-label">Grado Medio</span>
                <span class="info-value">Sistemas Microinformáticos y Redes</span>
              </div>
              <div class="info-row">
                <span class="info-label">Grado Superior</span>
                <span class="info-value">Desarrollo de Aplicaciones Web</span>
              </div>
              <div class="info-row">
                <span class="info-label">Intereses</span>
                <span class="info-value">Tech, Diseño, Gaming</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .about-text {
      color: var(--text-muted);
      line-height: 1.8;
      font-size: 1.05rem;
      margin-bottom: 16px;
    }

    .info-list {
      border-top: 1px solid var(--border);
    }

    .info-row {
      display: flex;
      justify-content: space-between;
      padding: 14px 0;
      border-bottom: 1px solid var(--border);
      font-size: 0.95rem;
    }

    .info-label {
      color: var(--text-muted);
    }

    .info-value {
      font-weight: 600;
    }
  `]
})
export class AboutComponent {}
