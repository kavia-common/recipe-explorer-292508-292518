import { Injectable } from '@angular/core';
import { BehaviorSubject, combineLatest, map, of } from 'rxjs';
import { Recipe, RecipeFilter } from '../models/recipe.model';

/**
 * Service providing mock recipe data and simple client-side filtering + state.
 */
@Injectable({ providedIn: 'root' })
export class MockDataService {
  private readonly recipes$ = new BehaviorSubject<Recipe[]>(this.seed());
  private readonly filter$ = new BehaviorSubject<RecipeFilter>({});

  /** Stream of filtered recipes based on active filter state. */
  readonly filteredRecipes$ = combineLatest([this.recipes$, this.filter$]).pipe(
    map(([recipes, filter]) => this.applyFilter(recipes, filter))
  );

  /** Current filter state observable. */
  readonly filterState$ = this.filter$.asObservable();

  // PUBLIC_INTERFACE
  setFilter(patch: Partial<RecipeFilter>) {
    /** Update filter state with partial patch. */
    const next = { ...this.filter$.value, ...patch };
    // Normalize empty strings to undefined
    if (next.search !== undefined && next.search?.trim() === '') next.search = undefined;
    if (next.cuisine !== undefined && next.cuisine?.trim() === '') next.cuisine = undefined;
    if (next.type !== undefined && next.type?.trim() === '') next.type = undefined;
    this.filter$.next(next);
  }

  // PUBLIC_INTERFACE
  getAll() {
    /** Return all recipes (unfiltered) as observable. */
    return this.recipes$.asObservable();
  }

  // PUBLIC_INTERFACE
  getById(id: string) {
    /** Return a single recipe by id as observable. */
    return this.recipes$.pipe(map(list => list.find(r => r.id === id)));
  }

  // PUBLIC_INTERFACE
  getFacets() {
    /** Compute available cuisine and type facets from current recipes. */
    return this.recipes$.pipe(
      map(list => {
        const cuisines = Array.from(new Set(list.map(r => r.cuisine))).sort();
        const types = Array.from(new Set(list.map(r => r.type || 'Unspecified'))).sort();
        return { cuisines, types };
      })
    );
  }

  private applyFilter(recipes: Recipe[], filter: RecipeFilter) {
    const search = filter.search?.toLowerCase().trim();
    return recipes.filter(r => {
      const matchesSearch = !search
        || r.title.toLowerCase().includes(search)
        || r.ingredients.some(i => i.toLowerCase().includes(search));
      const matchesCuisine = !filter.cuisine || r.cuisine === filter.cuisine;
      const matchesType = !filter.type || (r.type || 'Unspecified') === filter.type;
      return matchesSearch && matchesCuisine && matchesType;
    });
  }

  private seed(): Recipe[] {
    // 16 seed mock recipes showcasing variety; image uses picsum placeholders.
    const base = (id: number, title: string, cuisine: string, type: string, mins: number, tags: string[], ingredients: string[], steps: string[]): Recipe => ({
      id: String(id),
      title,
      cuisine,
      type,
      time: mins,
      tags,
      ingredients,
      steps,
      image: `https://picsum.photos/seed/recipe-${id}/600/400`
    });

    const loremIng = ['Olive oil', 'Salt', 'Pepper', 'Garlic', 'Onion'];
    const loremSteps = [
      'Prep ingredients and preheat oven/pan as needed.',
      'Combine spices and season to taste.',
      'Cook until done; rest before serving.',
    ];

    return [
      base(1, 'Lemon Herb Salmon', 'American', 'Pescatarian', 25, ['Seafood', 'Quick'], [...loremIng, 'Salmon', 'Lemon', 'Fresh herbs'], [...loremSteps]),
      base(2, 'Spaghetti Carbonara', 'Italian', 'Non-Vegetarian', 30, ['Pasta'], [...loremIng, 'Spaghetti', 'Eggs', 'Pancetta', 'Parmesan'], [...loremSteps]),
      base(3, 'Vegetable Stir-Fry', 'Chinese', 'Vegan', 20, ['Quick', 'Healthy'], [...loremIng, 'Mixed vegetables', 'Soy sauce', 'Ginger'], [...loremSteps]),
      base(4, 'Chicken Tikka Masala', 'Indian', 'Non-Vegetarian', 45, ['Spicy'], [...loremIng, 'Chicken', 'Yogurt', 'Tomato puree', 'Garam masala'], [...loremSteps]),
      base(5, 'Sushi Bowl', 'Japanese', 'Pescatarian', 35, ['Bowl', 'Seafood'], [...loremIng, 'Sushi rice', 'Nori', 'Salmon', 'Avocado'], [...loremSteps]),
      base(6, 'Greek Salad', 'Greek', 'Vegetarian', 15, ['Salad', 'Healthy'], [...loremIng, 'Tomato', 'Cucumber', 'Feta', 'Olives'], [...loremSteps]),
      base(7, 'Beef Tacos', 'Mexican', 'Non-Vegetarian', 25, ['Tacos'], [...loremIng, 'Ground beef', 'Tortillas', 'Lettuce', 'Salsa'], [...loremSteps]),
      base(8, 'Falafel Wrap', 'Middle Eastern', 'Vegan', 30, ['Wrap', 'Street Food'], [...loremIng, 'Chickpeas', 'Tahini', 'Pita', 'Parsley'], [...loremSteps]),
      base(9, 'Pad Thai', 'Thai', 'Non-Vegetarian', 35, ['Noodles'], [...loremIng, 'Rice noodles', 'Tamarind', 'Shrimp', 'Bean sprouts'], [...loremSteps]),
      base(10, 'Avocado Toast', 'American', 'Vegan', 10, ['Breakfast', 'Quick'], [...loremIng, 'Bread', 'Avocado', 'Chili flakes'], [...loremSteps]),
      base(11, 'Margherita Pizza', 'Italian', 'Vegetarian', 40, ['Pizza'], [...loremIng, 'Pizza dough', 'Tomato', 'Mozzarella', 'Basil'], [...loremSteps]),
      base(12, 'Shakshuka', 'Middle Eastern', 'Vegetarian', 30, ['Brunch'], [...loremIng, 'Eggs', 'Tomato', 'Cumin', 'Bell pepper'], [...loremSteps]),
      base(13, 'Butter Chicken', 'Indian', 'Non-Vegetarian', 50, ['Comfort'], [...loremIng, 'Chicken', 'Butter', 'Cream', 'Spices'], [...loremSteps]),
      base(14, 'Quinoa Bowl', 'American', 'Vegetarian', 25, ['Healthy', 'Bowl'], [...loremIng, 'Quinoa', 'Roasted veg', 'Lemon dressing'], [...loremSteps]),
      base(15, 'Fish and Chips', 'British', 'Pescatarian', 35, ['Fried'], [...loremIng, 'White fish', 'Potatoes', 'Batter'], [...loremSteps]),
      base(16, 'Chocolate Brownies', 'American', 'Dessert', 45, ['Dessert', 'Baking'], [...loremIng, 'Cocoa', 'Butter', 'Flour', 'Sugar'], [...loremSteps]),
    ];
  }
}
