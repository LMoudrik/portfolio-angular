import { Component } from '@angular/core';
import { HeroComponent } from '../hero/hero.component';
import { AproposComponent } from '../about/apropos.component';
import { SkillsComponent } from '../skills/skills.component';
import { GalleryComponent } from '../gallery/gallery.component';
import { ProjectsComponent } from '../projects/projects.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    HeroComponent,
    AproposComponent,
    SkillsComponent,
    GalleryComponent,
    ProjectsComponent
  ],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {}
