// src/app/root/root.component.ts
import { Component } from '@angular/core';
import { HeroComponent } from '../components/hero/hero.component';
import { NavbarComponent } from '../components/navbar/navbar.component';
import { AproposComponent } from '../components/about/apropos.component';
import { SkillsComponent } from "../components/skills/skills.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NavbarComponent, HeroComponent, AproposComponent, SkillsComponent],
  templateUrl: './root.component.html',
  styleUrls: ['./root.component.scss']
})
export class RootComponent {}
