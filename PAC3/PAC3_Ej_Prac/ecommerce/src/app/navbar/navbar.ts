import { Component, EventEmitter, Output } from '@angular/core';

export type NavSection = 'list' | 'template' | 'reactive';

export interface NavItem {
  label: string;
  section: NavSection;
}

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  @Output() selectSection = new EventEmitter<NavSection>();

  navItems: NavItem[] = [
    { label: 'Inici', section: 'list' },
    { label: 'Articles', section: 'list' },
    { label: 'Nou article plantilla', section: 'template' },
    { label: 'Nou article reactiu', section: 'reactive' },
  ];

  onSelect(section: NavSection): void {
    this.selectSection.emit(section);
  }
}

