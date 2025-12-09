import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Subject, Subscription, debounceTime } from 'rxjs';
import { MockDataService } from '../../services/mock-data.service';
import { Recipe } from '../../models/recipe.model';
import { RecipeCardComponent } from '../../components/recipe-card/recipe-card.component';
import { HighlightPipe } from '../../pipes/highlight.pipe';

/**
 * Page showing the searchable, filterable list of recipes.
 */
@Component({
  selector: 'app-recipe-list-page',
  standalone: true,
  imports: [CommonModule, FormsModule, RecipeCardComponent, HighlightPipe],
  template: `
    <section class="page" [attr.aria-busy]="loading">
      <div class="toolbar">
        <div class="search">
          <a class="skip" href="#main-content">Skip to content</a>
          <input type="text" [(ngModel)]="search" (ngModelChange)="onSearchChange($event)" aria-label="Search recipes by title or ingredients" placeholder="Search recipes..." />
          <span class="hint">Search by title or ingredient</span>
        </div>
        <div class="filters">
          <select [(ngModel)]="cuisine" (ngModelChange)="onCuisineChange($event)" aria-label="Filter by cuisine">
            <option value="">All cuisines</option>
            <option *ngFor="let c of cuisines" [value]="c">{{ c }}</option>
          </select>
          <select [(ngModel)]="type" (ngModelChange)="onTypeChange($event)" aria-label="Filter by type">
            <option value="">All types</option>
            <option *ngFor="let t of types" [value]="t">{{ t }}</option>
          </select>
        </div>
      </div>

      <div class="state" *ngIf="loading">Loading recipes...</div>
      <div class="state" *ngIf="!loading && recipes.length === 0">No recipes found. Try adjusting your search or filters.</div>

      <div id="main-content" class="grid" *ngIf="!loading && recipes.length > 0">
        <app-recipe-card
          *ngFor="let r of recipes; trackBy: trackById"
          [recipe]="r"
          (open)="openRecipe(r)">
        </app-recipe-card>
      </div>
    </section>
  `,
  styles: [`
    .page { padding: 16px; max-width: 1200px; margin: 0 auto; }
    .toolbar {
      display: grid; gap: 12px; grid-template-columns: 1fr; margin-bottom: 14px;
    }
    @media (min-width: 720px) {
      .toolbar { grid-template-columns: 1fr auto; align-items: end; }
    }
    .skip {
      position: absolute; left: -9999px; top: auto; width: 1px; height: 1px; overflow: hidden;
    }
    .skip:focus {
      position: static; width: auto; height: auto; background: #fff; padding: 4px 8px; border-radius: 6px; border: 1px solid rgba(17,24,39,0.12);
      box-shadow: 0 0 0 3px rgba(37,99,235,0.25);
    }
    .search {
      position: relative;
      display: flex; flex-direction: column;
      background: #fff; border: 1px solid rgba(17,24,39,0.08); border-radius: 12px; padding: 8px 10px;
      box-shadow: 0 8px 18px rgba(0,0,0,0.05);
    }
    .search input {
      border: none; outline: none; font-size: 14px; color: #0f172a; padding: 8px 6px;
    }
    .search input::placeholder { color: #6b7280; }
    .search .hint { font-size: 11px; color: #6B7280; padding: 0 6px 4px; }
    .filters { display: flex; gap: 10px; }
    .filters select {
      appearance: none; border: 1px solid rgba(17,24,39,0.1); border-radius: 10px; padding: 8px 10px; background: #fff;
      color: #111827; font-size: 14px; min-width: 160px;
      box-shadow: 0 6px 14px rgba(0,0,0,0.04);
    }
    .filters select:focus { outline: none; box-shadow: 0 0 0 3px rgba(37,99,235,0.25); border-color: rgba(37,99,235,0.45); }

    .state { color: #1f2937; background: linear-gradient(135deg, rgba(37,99,235,0.06), rgba(249,250,251,1)); border: 1px dashed rgba(17,24,39,0.12); padding: 16px; border-radius: 12px; text-align: center; }

    .grid {
      display: grid; gap: 14px;
      grid-template-columns: repeat(1, minmax(0,1fr));
    }
    @media (min-width: 600px) { .grid { grid-template-columns: repeat(2, minmax(0,1fr)); } }
    @media (min-width: 960px) { .grid { grid-template-columns: repeat(3, minmax(0,1fr)); } }
    @media (min-width: 1280px) { .grid { grid-template-columns: repeat(4, minmax(0,1fr)); } }
  `]
})
export class RecipeListPage implements OnInit, OnDestroy {
  loading = true;
  recipes: Recipe[] = [];

  cuisines: string[] = [];
  types: string[] = [];

  search = '';
  cuisine = '';
  type = '';

  private sub = new Subscription();
  private searchChange$ = new Subject<string>();

  constructor(private data: MockDataService, private router: Router) {}

  ngOnInit(): void {
    this.sub.add(this.data.filteredRecipes$.subscribe(list => {
      this.recipes = list;
      this.loading = false;
    }));
    this.sub.add(this.data.getFacets().subscribe(f => {
      this.cuisines = f.cuisines;
      this.types = f.types;
    }));

    this.sub.add(this.searchChange$.pipe(debounceTime(300)).subscribe(value => {
      this.data.setFilter({ search: value });
    }));
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }

  onSearchChange(val: string) {
    this.searchChange$.next(val);
  }
  onCuisineChange(val: string) {
    this.data.setFilter({ cuisine: val || undefined });
  }
  onTypeChange(val: string) {
    this.data.setFilter({ type: val || undefined });
  }

  trackById(_: number, r: Recipe) { return r.id; }

  openRecipe(r: Recipe) {
    this.router.navigate(['/recipes', r.id]);
  }
}
