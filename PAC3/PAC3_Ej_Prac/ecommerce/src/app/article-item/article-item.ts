import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { NgClass } from '@angular/common';
import { Article, ArticleQuantityChange } from '../models/article';

@Component({
  imports: [NgClass],
  selector: 'app-article-item',
  styleUrl: './article-item.css',
  templateUrl: './article-item.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ArticleItem {
  @Input({ required: true }) article!: Article;
  @Output() quantityChange = new EventEmitter<ArticleQuantityChange>();
  
  incrementar(): void{
  const newQuantity = this.article.quantityInCart + 1;
    this.quantityChange.emit({
      article: this.article,
      quantity: newQuantity,
    });

}
decrementar(): void {
    if (this.article.quantityInCart > 0) {
      const newQuantity = this.article.quantityInCart - 1;
      this.quantityChange.emit({
        article: this.article,
        quantity: newQuantity,
      })
  }
}
}

