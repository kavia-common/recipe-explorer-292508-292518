import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Observable, of, switchMap, map, startWith } from 'rxjs';
import { MockDataService } from '../../services/mock-data.service';

/**
 * Page showing the full details of a selected recipe.
 */
@Component({
  selector: 'app-recipe-detail-page',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <section class="detail">
      <button class="back" (click)="goBack()" aria-label="Back to recipes">← Back</button>

      <div class="state" *ngIf="(vm$ | async) === null" aria-live="polite">Loading recipe...</div>
      <div class="state" *ngIf="(vm$ | async) === undefined" aria-live="assertive">Recipe not found.</div>

      <ng-container *ngIf="(vm$ | async) as vm">
        <div class="hero" [style.backgroundImage]="'url(' + vm.image + ')'">
          <div class="overlay"></div>
          <div class="titlewrap">
            <h1>{{ vm.title }}</h1>
            <div class="meta">
              <span class="badge">{{ vm.cuisine }}</span>
              <span class="dot"></span>
              <span>{{ vm.time }} minutes</span>
            </div>
          </div>
        </div>

        <div class="body">
          <div class="panel">
            <h2>Ingredients</h2>
            <ul>
              <li *ngFor="let i of vm.ingredients">{{ i }}</li>
            </ul>
          </div>
          <div class="panel">
            <h2>Steps</h2>
            <ol>
              <li *ngFor="let s of vm.steps">{{ s }}</li>
            </ol>
          </div>
        </div>
      </ng-container>
    </section>
  `,
  styles: [`
    .detail { padding-bottom: 24px; }
    .state { color: #1f2937; background: #fff; border: 1px dashed rgba(17,24,39,0.12); padding: 16px; margin: 16px; border-radius: 12px; text-align: center; }
    .back {
      margin: 16px; padding: 8px 12px; border-radius: 10px; border: 1px solid rgba(17,24,39,0.12);
      background: #fff; cursor: pointer; color: #111827;
      box-shadow: 0 6px 14px rgba(0,0,0,0.05);
    }
    .back:hover { border-color: rgba(37,99,235,0.35); box-shadow: 0 0 0 3px rgba(37,99,235,0.18); }
    .hero {
      height: 280px; background-size: cover; background-position: center; position: relative; border-radius: 16px; margin: 0 16px;
      overflow: hidden; box-shadow: 0 16px 36px rgba(0,0,0,0.18);
    }
    .overlay { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,0.35), rgba(0,0,0,0.15) 40%, rgba(0,0,0,0.55)); }
    .titlewrap { position: absolute; left: 20px; bottom: 16px; color: #fff; }
    .titlewrap h1 { margin: 0 0 6px; font-size: 26px; text-shadow: 0 2px 8px rgba(0,0,0,0.4); }
    .meta { display: flex; align-items: center; gap: 10px; font-weight: 600; }
    .badge { background: rgba(245,158,11,0.9); color: #111827; padding: 4px 8px; border-radius: 999px; }
    .dot { width: 4px; height: 4px; border-radius: 50%; background: #fff; }

    .body { display: grid; gap: 16px; grid-template-columns: 1fr; margin: 18px 16px 0; }
    @media (min-width: 900px) { .body { grid-template-columns: 1fr 2fr; } }
    .panel {
      background: #fff; border: 1px solid rgba(17,24,39,0.08); border-radius: 16px; padding: 16px;
      box-shadow: 0 10px 24px rgba(0,0,0,0.06);
    }
    h2 { margin: 0 0 10px; color: #111827; }
    ul, ol { margin: 0; padding-left: 18px; color: #374151; }
    li + li { margin-top: 6px; }
  `]
})
export class RecipeDetailPage implements OnInit {
  vm$!: Observable<any | null | undefined>;

  constructor(private route: ActivatedRoute, private router: Router, private data: MockDataService) {}

  ngOnInit(): void {
    this.vm$ = this.route.paramMap.pipe(
      switchMap(params => this.data.getById(params.get('id') || '')),
      map(recipe => recipe ?? undefined),
      startWith(null)
    );
  }

  goBack() {
    this.router.navigate(['/recipes']);
  }
}
