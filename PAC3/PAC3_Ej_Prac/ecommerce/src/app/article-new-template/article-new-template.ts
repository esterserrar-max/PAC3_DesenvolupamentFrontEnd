import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

export interface NewArticleForm {
  name: string;
  description: string;
  price: number | null;
  imageUrl: string;
  isOnSale: boolean;
}

@Component({
  imports: [FormsModule],
  standalone: true,
  selector: 'app-article-new-template',
  styleUrl: './article-new-template.css',
  templateUrl: './article-new-template.html',
})
export class ArticleNewTemplate {
  article: NewArticleForm = this.createEmptyArticle();
  submitted = false;

  private createEmptyArticle(): NewArticleForm {
    return {
      name: '',
      description: '',
      price: null,
      imageUrl: '',
      isOnSale: true,
    };
  }

  onSubmit(form: NgForm): void {
  this.submitted = true;

  if (form.invalid) {
    return;
  }

  console.log('Nou article (plantilla):', this.article);

  this.article = this.createEmptyArticle();
  form.resetForm(this.article);
  this.submitted = false;
}
}
