import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="gallery">
      <h2>Gallery Page</h2>
      <p>Contenu temporaire de la galerie...</p>
    </section>
  `,
  styles: [`
    .gallery {
      padding: 2rem;
      text-align: center;
      color: white;
    }
  `]
})
export class GalleryComponent {}
