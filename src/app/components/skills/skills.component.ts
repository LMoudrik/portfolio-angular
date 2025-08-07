import { Component, ElementRef, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

type Skill = { name: string; icon: string };

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.scss'],
})
export class SkillsComponent implements OnInit {
  skills: Skill[] = [
    { name: 'HTML',       icon: '/html.png' },
    { name: 'CSS',        icon: '/css.jpg' },
    { name: 'JavaScript', icon: '/js.jpg' },
    { name: 'PHP',        icon: '/php.png' },
    { name: 'Java',       icon: '/java.png' },
    { name: 'Python',     icon: '/python.png' },
    { name: 'C',          icon: '/c.png' },
    { name: 'Node.js',    icon: '/nodeJs.png' },
    { name: 'MySQL',      icon: '/mysql.png' },
    { name: 'PostgreSQL', icon: '/postgresql.png' },
    { name: 'Angular',    icon: '/angular.png' },
    { name: 'Laravel',    icon: '/laravel.png' },
    { name: 'WordPress',  icon: '/W.png' },
    { name: 'Postman',    icon: '/postman.jpg' },
    { name: 'Selenium',   icon: '/selenuim.png' },
    { name: 'UiPath',     icon: '/uipath.jpg' },
    { name: 'JMeter',     icon: '/jmeter.png' },
    { name: 'GitHub',     icon: '/G.png' },
    { name: 'Trello',     icon: '/trello.png' },
    { name: 'Google Workspace', icon: '/gw.png' },
    { name: 'Canva',      icon: '/canva.png' },
    { name: 'Photoshop',  icon: '/ps.png' },
  ];

  constructor(private el: ElementRef<HTMLElement>) {}

  ngOnInit(): void {
    const section = this.el.nativeElement.querySelector('.skills');
    if (!section) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    io.observe(section);
  }

  trackByName = (_: number, item: Skill) => item.name;
}
