from typing import List, Optional
from app.repositories.base_repository import IRecipeRepository
from app.models import Recipe, Category


class RecipeService:
    """Service layer for recipe business logic.
    
    Follows Dependency Inversion Principle - depends on IRecipeRepository
    abstraction, not concrete implementation.
    """
    
    def __init__(self, repository: IRecipeRepository):
        self._repository = repository
    
    def get_all_recipes(self) -> List[Recipe]:
        """Get all available recipes"""
        return self._repository.get_all()
    
    def get_recipe_by_id(self, recipe_id: str) -> Optional[Recipe]:
        """Get a specific recipe by ID"""
        return self._repository.get_by_id(recipe_id)
    
    def get_recipes_by_category(self, category: Category) -> List[Recipe]:
        """Get all recipes in a specific category"""
        return self._repository.get_by_category(category)
    
    def search_recipes(self, query: str) -> List[Recipe]:
        """Search recipes by name, description, or ingredients"""
        if not query or len(query.strip()) < 2:
            return []
        return self._repository.search(query.strip())
    
    def filter_recipes(
        self, 
        categories: Optional[List[Category]] = None,
        search_query: Optional[str] = None,
        max_prep_time: Optional[int] = None,
        max_cook_time: Optional[int] = None,
        max_calories: Optional[int] = None
    ) -> List[Recipe]:
        """Filter recipes by multiple criteria"""
        recipes = self._repository.get_all()
        
        # Filter by categories
        if categories:
            recipes = [
                r for r in recipes 
                if any(cat in r.categories for cat in categories)
            ]
        
        # Filter by search query
        if search_query:
            search_lower = search_query.lower()
            recipes = [
                r for r in recipes
                if search_lower in r.name.lower() 
                or search_lower in r.description.lower()
                or any(search_lower in ing.lower() for ing in r.ingredients)
            ]
        
        # Filter by prep time
        if max_prep_time is not None:
            recipes = [r for r in recipes if r.prep_time <= max_prep_time]
        
        # Filter by cook time
        if max_cook_time is not None:
            recipes = [r for r in recipes if r.cook_time <= max_cook_time]
        
        # Filter by calories
        if max_calories is not None:
            recipes = [r for r in recipes if r.nutrition.calories <= max_calories]
        
        return recipes
    
    def calculate_meal_plan_nutrition(self, recipe_ids: List[str]) -> dict:
        """Calculate total nutrition for a list of recipes"""
        total = {
            "calories": 0,
            "protein": 0,
            "carbs": 0,
            "fat": 0,
            "fiber": 0
        }
        
        for recipe_id in recipe_ids:
            recipe = self._repository.get_by_id(recipe_id)
            if recipe:
                total["calories"] += recipe.nutrition.calories
                total["protein"] += recipe.nutrition.protein
                total["carbs"] += recipe.nutrition.carbs
                total["fat"] += recipe.nutrition.fat
                total["fiber"] += recipe.nutrition.fiber or 0
        
        return total

