import { Component } from '@angular/core';
import { Navbar, NavSection } from './navbar/navbar';
import { ArticleList } from './article-list/article-list';
import { ArticleNewTemplate } from './article-new-template/article-new-template';

@Component({
  selector: 'app-root',
  imports: [Navbar, ArticleList, ArticleNewTemplate],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  currentSection: NavSection = 'list';

  onSectionChange(section: NavSection): void {
    this.currentSection = section;
  }
}
