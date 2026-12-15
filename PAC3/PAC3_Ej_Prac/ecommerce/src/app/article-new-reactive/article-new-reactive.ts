import { Component, inject } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';

export const NameArticleValidator: ValidatorFn = (
  control: AbstractControl
): ValidationErrors | null => {
  const value = control.value;

  if (!value || typeof value !== 'string') {
    return null;
  }

  const forbiddenNames = ['prueba', 'test', 'mock', 'fake'];
  const normalized = value.trim().toLowerCase();

  return forbiddenNames.includes(normalized) ? { forbiddenName: true } : null;
};

@Component({
  imports: [ReactiveFormsModule],
  standalone: true,
  selector: 'app-article-new-reactive',
  styleUrl: './article-new-reactive.css',
  templateUrl: './article-new-reactive.html',
})
export class ArticleNewReactive {
  private fb = inject(FormBuilder);

  articleForm = this.fb.group({
    name: ['', [Validators.required, NameArticleValidator]],
    price: [null, [Validators.required, Validators.min(0.1)]],
    imageUrl: ['', [Validators.required, Validators.pattern(/^https?:\/\/.+/i)]],
    isOnSale: [false],
  });

  onSubmit(): void {
    this.articleForm.markAllAsTouched();

    if (this.articleForm.invalid) {
      return;
    }

    console.log('Nou article:', this.articleForm.value);
    this.articleForm.reset({ isOnSale: false });
  }
}
