import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Project {
  title: string;
  type: string;
  description: string;
  role: string;
  image?: string;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss']
})
export class ProjectsComponent {
  filter: string = 'Tous';

  projects: Project[] = [
    { title: 'Plateforme collaborative interne – ADD', type: 'Stage',
      description: 'Application web interne pour centraliser et partager les connaissances de la Digital Factory.',
      role: 'Développement solo (Scrum)', image: '/add.png' },

    { title: 'Application de gestion des stages – Parlement', type: 'Stage',
      description: 'Digitalisation du processus de gestion des demandes de stage internes, avec validation/refus RH.',
      role: 'Développement solo (Scrum)', image: '/parlement.png' },

    { title: 'Projet site web touristique – GITEX Africa', type: 'Académique',
      description: 'Site vitrine pour les visiteurs étrangers souhaitant découvrir le Maroc (infos, photos, points d’intérêt).',
      role: 'Développement binôme', image: '/poster.jpg' },

    { title: 'Automatisation RPA – CMR', type: 'Stage',
      description: 'Automatisation de la saisie et du tri de données Excel avec UiPath pour gagner en productivité.',
      role: 'Développement solo', image: '/cmr.png' },

    { title: 'Site e-commerce Skincare', type: 'Académique',
      description: 'Boutique en ligne avec pages produits, panier simple et système de contact.',
      role: 'Développement solo', image: '/skin.png' },

    { title: 'Portail des écoles régionales', type: 'Académique',
      description: 'Liste des écoles de Rabat‑Salé‑Kénitra : adresses, contacts, programmes et galerie.',
      role: 'Développement solo', image: '/ecole.png' },

    { title: 'Jeu Python – Snake', type: 'Personnel',
      description: 'Jeu Snake développé en Python avec une interface simple et interactive.',
      role: 'Développement solo', image: '/snake.png' },

    { title: 'Jeu Python – Tic‑Tac‑Toe', type: 'Personnel',
      description: 'Tic‑Tac‑Toe développé en Python (logique de jeu et détection des vainqueurs).',
      role: 'Développement solo', image: '/Tic.png' },

    { title: 'ToDoList personnelle (en cours)', type: 'Personnel',
      description: 'Application de gestion des tâches avec priorités, filtres et sauvegarde locale.',
      role: 'Développement solo', image: '/todo.png' },

    { title: 'Carte de visite – Freelance', type: 'Freelance',
      description: 'Création d’une carte de visite pour un centre.',
      role: 'Développement solo', image: '/carteV_verso.jpg' },

    { title: 'Portfolio freelance (confidentiel)', type: 'Freelance',
      description: 'Portfolio professionnel développé sur mesure (détails confidentiels).',
      role: 'Développement solo', image: '/p.png' }
  ];

  get filteredProjects() {
    if (this.filter === 'Tous') return this.projects;
    return this.projects.filter(p => p.type === this.filter);
  }

  setFilter(filter: string) {
    this.filter = filter;
  }
}
