/**
 * Recipe domain model definitions.
 */

// PUBLIC_INTERFACE
export interface Recipe {
  id: string;
  title: string;
  image: string; // URL or asset path
  cuisine: string;
  time: number; // in minutes
  ingredients: string[];
  steps: string[];
  tags: string[];
  type?: string; // e.g. 'Vegetarian', 'Vegan', 'Dessert'
}

// PUBLIC_INTERFACE
export interface RecipeFilter {
  search?: string;
  cuisine?: string;
  type?: string;
  tags?: string[];
}
