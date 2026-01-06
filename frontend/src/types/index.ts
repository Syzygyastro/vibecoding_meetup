export interface Nutrition {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber?: number;
  sugar?: number;
}

export interface Recipe {
  id: string;
  name: string;
  description: string;
  image: string;
  prep_time: number;
  cook_time: number;
  servings: number;
  ingredients: string[];
  instructions: string[];
  nutrition: Nutrition;
  categories: Category[];
}

// Alias for convenience
export type RecipeWithCamelCase = Omit<Recipe, 'prep_time' | 'cook_time'> & {
  prepTime: number;
  cookTime: number;
}

export type Category = 
  | 'keto'
  | 'vegan'
  | 'vegetarian'
  | 'low-carb'
  | 'high-protein'
  | 'paleo'
  | 'mediterranean'
  | 'gluten-free'
  | 'dairy-free';

export interface CategoryInfo {
  id: Category;
  name: string;
  color: 'cyan' | 'magenta' | 'purple' | 'yellow' | 'green';
}

export interface MealPlan {
  [day: string]: string[]; // day -> array of recipe IDs
}

export interface AppState {
  favorites: string[];
  mealPlan: MealPlan;
}

