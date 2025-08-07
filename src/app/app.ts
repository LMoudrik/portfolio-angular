// src/app/app.ts
import { Component, OnInit, signal } from '@angular/core';
import * as AOS from 'aos';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
  imports: [],
  standalone: true
})
export class App implements OnInit {
  protected readonly title = signal('mon-portfolio');

 ngOnInit(): void {
  AOS.init({
    duration: 1000,
    once: true
  });
  }
}
