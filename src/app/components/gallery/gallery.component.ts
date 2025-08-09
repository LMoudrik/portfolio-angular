import { Component, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './gallery.component.html',
  styleUrls: ['./gallery.component.scss']
})
export class GalleryComponent implements AfterViewInit {

  gitex = ['/gitex1.jpg', '/gitex2.jpg', '/gitex3.jpg', '/gitex4.jpg', '/gitex5.jpg','/gitex6.jpg', '/gitex7.jpg','/gitex8.jpg','/esante1.jpg', '/esante2.jpg'];
//   esante = ['/esante1.jpg', '/esante2.jpg'];

  ngAfterViewInit(): void {
    const els = document.querySelectorAll('.gallery-item');
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('in-view');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.15 });
    els.forEach(el => io.observe(el));
  }
}
