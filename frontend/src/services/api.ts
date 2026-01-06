import type { Recipe, Category, CategoryInfo } from '@/types';

const API_BASE_URL = 'http://localhost:8000/api';

class ApiService {
  private async fetch<T>(endpoint: string, options?: RequestInit): Promise<T> {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    return response.json();
  }

  // Recipe endpoints
  async getAllRecipes(): Promise<Recipe[]> {
    return this.fetch<Recipe[]>('/recipes/');
  }

  async getRecipeById(id: string): Promise<Recipe> {
    return this.fetch<Recipe>(`/recipes/${id}`);
  }

  async searchRecipes(query: string): Promise<Recipe[]> {
    return this.fetch<Recipe[]>(`/recipes/search?q=${encodeURIComponent(query)}`);
  }

  async filterRecipes(params: {
    categories?: Category[];
    search?: string;
    maxPrepTime?: number;
    maxCookTime?: number;
    maxCalories?: number;
  }): Promise<Recipe[]> {
    const searchParams = new URLSearchParams();
    
    if (params.categories?.length) {
      params.categories.forEach(cat => searchParams.append('categories', cat));
    }
    if (params.search) {
      searchParams.append('search', params.search);
    }
    if (params.maxPrepTime !== undefined) {
      searchParams.append('max_prep_time', params.maxPrepTime.toString());
    }
    if (params.maxCookTime !== undefined) {
      searchParams.append('max_cook_time', params.maxCookTime.toString());
    }
    if (params.maxCalories !== undefined) {
      searchParams.append('max_calories', params.maxCalories.toString());
    }

    return this.fetch<Recipe[]>(`/recipes/filter?${searchParams.toString()}`);
  }

  async getRecipesByCategory(category: Category): Promise<Recipe[]> {
    return this.fetch<Recipe[]>(`/recipes/category/${category}`);
  }

  // Category endpoints
  async getAllCategories(): Promise<CategoryInfo[]> {
    return this.fetch<CategoryInfo[]>('/categories/');
  }

  // Nutrition summary for meal planning
  async calculateNutritionSummary(recipeIds: string[]): Promise<{
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    fiber: number;
  }> {
    return this.fetch('/recipes/nutrition-summary', {
      method: 'POST',
      body: JSON.stringify(recipeIds),
    });
  }
}

export const api = new ApiService();

