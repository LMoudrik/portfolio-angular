import { Component, ElementRef, AfterViewInit, ViewChild } from '@angular/core';

@Component({
  selector: 'app-apropos',
  standalone: true,
  templateUrl: './apropos.component.html',
  styleUrls: ['./apropos.component.scss']
})
export class AproposComponent implements AfterViewInit {
  @ViewChild('aproposSection') aproposSection!: ElementRef;

  ngAfterViewInit(): void {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target); // empêche l’animation à chaque scroll
        }
      });
    }, { threshold: 0.2 });

    observer.observe(this.aproposSection.nativeElement);
  }
}
