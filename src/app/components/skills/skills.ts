import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="habilidades">
      <div class="container">
        <p class="section-label">Habilidades</p>
        <h2 class="section-heading">Tecnologías que uso</h2>
        <div class="skills-grid">
          @for (skill of skills; track skill.name) {
            <div class="skill-chip">
              {{ skill.name }}
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styles: [`
    .skills-grid {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }

    .skill-chip {
      padding: 10px 22px;
      border: 1.5px solid var(--border);
      border-radius: 6px;
      font-size: 0.9rem;
      font-weight: 500;
      color: var(--text);
      transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
      cursor: default;
    }

    .skill-chip:hover {
      background: var(--accent);
      color: #fff;
      border-color: var(--accent);
      transform: translateY(-4px) scale(1.02);
      box-shadow: 0 6px 12px rgba(0, 0, 0, 0.1);
    }
  `]
})
export class SkillsComponent {
  skills = [
    { name: 'Angular' },
    { name: 'TypeScript' },
    { name: 'HTML' },
    { name: 'CSS / SCSS' },
    { name: 'Bootstrap' },
    { name: 'JavaScript' },
    { name: 'Node.js' },
    { name: 'Python' },
    { name: 'SQL' },
    { name: 'REST APIs' },
    { name: 'Git' },
    { name: 'Docker' },
    { name: 'Linux' },
    { name: 'Figma' },
  ];
}
