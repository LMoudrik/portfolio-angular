import { Component, HostListener } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {
  theme: 'dark' | 'light' = 'dark';
  menuOpen = false;
  showNavbar = true;
  lastScrollTop = 0;

  constructor(private router: Router) {
    document.documentElement.setAttribute('data-theme', this.theme);
  }

  toggleTheme() {
    this.theme = this.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', this.theme);
  }
  toggleMenu() { this.menuOpen = !this.menuOpen; }
  closeMenu() { this.menuOpen = false; }

  // Go to home and smooth-scroll to the target id
  async goTo(id: string) {
    await this.router.navigateByUrl('/home');
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 0);
    this.closeMenu();
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    const currentScroll = window.pageYOffset || document.documentElement.scrollTop;
    const threshold = 10;
    if (currentScroll < this.lastScrollTop - threshold) this.showNavbar = true;
    else if (currentScroll > this.lastScrollTop + threshold) this.showNavbar = false;
    this.lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
  }
}
