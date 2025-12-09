import { Routes } from '@angular/router';
import { RecipeListPage } from './pages/recipe-list/recipe-list.page';
import { RecipeDetailPage } from './pages/recipe-detail/recipe-detail.page';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'recipes' },
  { path: 'recipes', component: RecipeListPage, title: 'Recipes • Recipe Explorer' },
  { path: 'recipes/:id', component: RecipeDetailPage, title: 'Recipe Details • Recipe Explorer' },
  { path: '**', redirectTo: 'recipes' }
];
