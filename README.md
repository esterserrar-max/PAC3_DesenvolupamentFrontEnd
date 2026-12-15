# PAC3 — Angular Components, State Management & Forms

- **Author:** Ester Serra Rodriguez

## Project Overview

## Project Overview

This repository contains university coursework exercises developed for **PAC3** at the **Universitat Oberta de Catalunya (UOC)**, focused on building modular Angular components, managing component communication and change detection, and implementing both template-driven and reactive forms.


---

## Exercises Summary

### Exercises 2 & 3 — Conditional Rendering & Dynamic Styling
- **External Media:** Used external **Unsplash** URLs for the product images.
- **Dynamic Price Styling:** Refactored two separate `<p>` elements (green for in-stock items, red for out-of-stock) from Exercise 2 into a single `<p>` element using `[ngClass]` in Exercise 3, eliminating markup duplication.
- **Stock Visibility Control:** Added `@if` and `@else` blocks to hide quantity controls and action buttons when an item is unavailable, displaying a clear `"Out of stock"` (*Sense estoc*) message instead.
- **Sale Highlighting:** Used `[ngClass]` to dynamically apply a background highlight class to items on sale without duplicating the component structure.

### Exercise 4 — Parent-Child Communication & `OnPush` Change Detection
- **Centralized State (`ArticleList`):** Updated `ArticleList` as the parent data hub holding the article collection and managing cart quantities.
- **Child-to-Parent Events:** Emitted quantity updates from child components to the parent using `@Output()` and `quantityChange = new EventEmitter<ArticleQuantityChange>()`.
- **Performance Optimization:** Configured `changeDetection: ChangeDetectionStrategy.OnPush` inside `@Component` to limit unnecessary change detection cycles.
- **Immutable State Updates:** Added an `id` property to the `Article` model and implemented `onQuantityChange(event: ArticleQuantityChange): void` to return an updated array via `.map(...)`.

### Exercise 5 — Navigation Component & Control Flow
- **Angular CLI Component:** Generated a new navigation component (`navbar.ts`) to configure sections and navigation links.
- **Navigation Events & Iteration:** Used `@Output()` / `EventEmitter` to notify the parent component of the active section on click, and rendered links using Angular's `@for` block with `track`.

### Exercise 6 — Template-Driven Forms
- **Component & Model Setup (`article-new-template.ts`):** Defined the component interface and initialized an empty article object.
- **Two-Way Binding & Validation (`article-new-template.html`):** Built the form with `#articleForm="ngForm"`, `(ngSubmit)="onSubmit()"`, and `[(ngModel)]` bindings, displaying conditional validation messages (`required` and `pattern`) via `@if` and resetting the form after submission with `resetForm()`.

### Exercise 7 — Reactive Forms & Custom Validators
- **Custom Validation:** Imported form types from `@angular/forms` and implemented a custom validator function to check whether the article name contains restricted words specified in the assignment.
- **FormBuilder & Template Binding:** Injected `FormBuilder` to group form controls and validators cleanly in TypeScript, and connected the HTML template using `[formGroup]="articleForm"`, `(ngSubmit)="onSubmit()"`, and `formControlName`.

---

## Key Takeaways

Through this assignment, I gained hands-on experience with core Angular architecture and form patterns. While reactive forms with `FormBuilder` and custom validators required extra effort compared to the more intuitive template-driven approach, practicing component imports and parent-child data flow (`@Input` and `@Output`) solidified my understanding of modular front-end development.
