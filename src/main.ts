import { provideHttpClient } from '@angular/common/http';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { routes } from './app/app.routes';
import { RootComponent } from './app/root/root.component';

bootstrapApplication(RootComponent, {
  providers: [
    provideHttpClient(),
    provideRouter(routes) // Ajout du routing
  ]
});
// main.ts
// main.ts (Angular 16+)
const sf = document.getElementById('starfield');
if (sf && !sf.querySelector('.layer')) {
  const l = document.createElement('div');
  l.className = 'layer';
  sf.appendChild(l);
}

// Lire le thème stocké (dark par défaut)
const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
document.documentElement.setAttribute('data-theme', savedTheme ?? 'dark');

// Expose un helper global (optionnel) pour ton bouton soleil/lune
(window as any).toggleTheme = () => {
  const current = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', current);
  localStorage.setItem('theme', current);
};

