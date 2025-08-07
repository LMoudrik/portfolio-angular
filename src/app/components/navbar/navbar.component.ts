import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-navbar',
  standalone: true,
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {
  
  theme: 'dark' | 'light' = 'dark';
  menuOpen: boolean = false;
  showNavbar: boolean = true;
  lastScrollTop: number = 0;

  constructor() {
    document.documentElement.setAttribute('data-theme', this.theme);
  }

  toggleTheme() {
    this.theme = this.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', this.theme);
  }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu() {
    this.menuOpen = false;
  }

@HostListener('window:scroll', [])
onWindowScroll() {
  const currentScroll = window.pageYOffset || document.documentElement.scrollTop;
  const threshold = 10;

  if (currentScroll < this.lastScrollTop - threshold) {
    this.showNavbar = true; // remonte → afficher
  } else if (currentScroll > this.lastScrollTop + threshold) {
    this.showNavbar = false; // descend → cacher
  }

  this.lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
}


}
