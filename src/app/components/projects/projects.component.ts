import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="projects">
      <h2>Projects Page</h2>
      <p>Contenu temporaire de la section projets...</p>
    </section>
  `,
  styles: [`
    .projects {
      padding: 2rem;
      text-align: center;
      color: white;
    }
  `]
})
export class ProjectsComponent {}
