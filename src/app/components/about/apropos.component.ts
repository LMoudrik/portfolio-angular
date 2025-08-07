import { Component, AfterViewInit, ElementRef, ViewChild } from '@angular/core';

@Component({
  selector: 'app-apropos',
  templateUrl: './apropos.component.html',
  styleUrls: ['./apropos.component.scss']
})
export class AproposComponent implements AfterViewInit {
  @ViewChild('aproposRef', { static: true }) aproposRef!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    const el = this.aproposRef.nativeElement;

    const observer = new IntersectionObserver((entries, obs) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          el.classList.add('visible');   // triggers fade-up + line animation
          obs.unobserve(entry.target);   // run once
        }
      }
    }, {
      threshold: 0.2,
      root: null,
      rootMargin: '0px 0px -10% 0px' // triggers a touch earlier
    });

    observer.observe(el);
  }
}
