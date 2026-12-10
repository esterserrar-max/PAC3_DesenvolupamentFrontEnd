import { Component } from '@angular/core';
import {Article, ArticleQuantityChange} from '../models/article';
import { ArticleItem } from '../article-item/article-item';

@Component({
  imports: [ArticleItem],
  selector: 'app-article-list',
  template: `  <section class="article-list">
      <h2>Catàleg d'articles</h2>

      <div class="list-grid">
        @for (item of articles; track item.id) {
          <app-article-item 
          [article]="item"
          (quantityChange)="onQuantityChange($event)" 
          />
        }
      </div>
    </section>
  `,
  styles: [`
    .article-list {
      padding: 1.5rem;
    }

    h2 {
      margin-bottom: 1rem;
    }

    .list-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: 1.25rem;
    }
  `],
})
export class ArticleList {
  articles: Article[] = [
    { id: 1,
      name: 'Motxilla Urbana Impermeable 25L',
      imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600',
      price: 54.95,
      isOnSale: true,
      quantityInCart: 1,
    },
    {
      id: 2,
      name: 'Auriculars sense fils Minimal',
      imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600',
      price: 79.00,
      isOnSale: true,
      quantityInCart: 0,
    },
    { id: 3,
      name: 'Ampolla tèrmica d’acer inoxidable',
      imageUrl: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600',
      price: 24.50,
      isOnSale: false,
      quantityInCart: 0,
    },
  ];
  
  onQuantityChange(event: ArticleQuantityChange): void {
    this.articles = this.articles.map((article) =>
      article.id === event.article.id
        ? { ...article, quantityInCart: event.quantity }
        : article
    );

}
}