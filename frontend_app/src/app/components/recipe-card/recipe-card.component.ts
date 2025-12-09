import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Recipe } from '../../models/recipe.model';

/**
 * Card for displaying a recipe in a grid/list.
 */
@Component({
  selector: 'app-recipe-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <article class="card" (click)="open.emit(recipe)" tabindex="0" (keyup.enter)="open.emit(recipe)" role="button" [attr.aria-label]="recipe.title">
      <div class="thumb" [style.backgroundImage]="'url(' + recipe.image + ')'"></div>
      <div class="content">
        <h3 class="title">{{ recipe.title }}</h3>
        <div class="meta">
          <span class="badge">{{ recipe.cuisine }}</span>
          <span class="dot"></span>
          <span class="time">{{ recipe.time }}m</span>
        </div>
        <div class="tags">
          <span class="tag" *ngFor="let t of (recipe.tags || []).slice(0,3)">{{ t }}</span>
        </div>
      </div>
    </article>
  `,
  styles: [`
    .card {
      display: flex; flex-direction: column; overflow: hidden; border-radius: 14px;
      background: #fff; border: 1px solid rgba(17,24,39,0.06);
      box-shadow: 0 10px 24px rgba(0,0,0,0.06);
      transition: transform .15s ease, box-shadow .15s ease;
      cursor: pointer; outline: none;
    }
    .card:focus { box-shadow: 0 0 0 3px rgba(37,99,235,0.35), 0 12px 28px rgba(0,0,0,0.08); }
    .card:hover { transform: translateY(-2px); box-shadow: 0 14px 32px rgba(0,0,0,0.1); }
    .thumb { width: 100%; aspect-ratio: 3/2; background-size: cover; background-position: center; }
    .content { padding: 12px 14px; }
    .title { font-size: 16px; color: #111827; margin: 0 0 6px; line-height: 1.3; }
    .meta { display: flex; align-items: center; gap: 8px; color: #6B7280; font-size: 12px; }
    .badge {
      background: linear-gradient(135deg, rgba(37,99,235,0.1), rgba(59,130,246,0.1));
      color: #1f50c7; padding: 2px 8px; border-radius: 999px; font-weight: 600;
      border: 1px solid rgba(37,99,235,0.15);
    }
    .dot { width: 4px; height: 4px; border-radius: 50%; background: #9CA3AF; }
    .time { color: #374151; }
    .tags { margin-top: 8px; display: flex; gap: 6px; flex-wrap: wrap; }
    .tag {
      font-size: 11px; color: #92400E; background: rgba(245,158,11,0.12);
      border: 1px solid rgba(245,158,11,0.3); padding: 2px 6px; border-radius: 8px; font-weight: 600;
    }
  `]
})
export class RecipeCardComponent {
  @Input() recipe!: Recipe;
  @Output() open = new EventEmitter<Recipe>();
}
