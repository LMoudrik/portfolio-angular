import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule], 
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.scss']
})
export class HeroComponent implements OnInit {

  typedText: string = '';
  fullText: string = 'Ingénieure en Systèmes d’Information & Transformation Digitale';
  index: number = 0;

  ngOnInit(): void {
    this.typeText();
  }
digits = Array.from({ length: 50 }, () => ({
  value: Math.floor(Math.random() * 10),
  top: Math.random() * 100,
  left: Math.random() * 100
}));


  typeText(): void {
    if (this.index < this.fullText.length) {
      this.typedText += this.fullText.charAt(this.index);
      this.index++;
      setTimeout(() => this.typeText(), 90); // vitesse de frappe
    }
  }
}
