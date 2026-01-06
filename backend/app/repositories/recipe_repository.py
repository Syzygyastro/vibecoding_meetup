from typing import List, Optional
from app.repositories.base_repository import IRecipeRepository
from app.models import Recipe, Category
from app.data import RECIPES


class RecipeRepository(IRecipeRepository):
    """Concrete implementation of IRecipeRepository using hardcoded data.
    
    Follows Open/Closed Principle - can be replaced with a database
    implementation without modifying the service layer.
    """
    
    def __init__(self):
        self._recipes = RECIPES
    
    def get_all(self) -> List[Recipe]:
        """Get all recipes"""
        return self._recipes
    
    def get_by_id(self, recipe_id: str) -> Optional[Recipe]:
        """Get a recipe by its ID"""
        for recipe in self._recipes:
            if recipe.id == recipe_id:
                return recipe
        return None
    
    def get_by_category(self, category: Category) -> List[Recipe]:
        """Get recipes by category"""
        return [
            recipe for recipe in self._recipes 
            if category in recipe.categories
        ]
    
    def search(self, query: str) -> List[Recipe]:
        """Search recipes by name or ingredients"""
        query_lower = query.lower()
        results = []
        
        for recipe in self._recipes:
            # Search in name
            if query_lower in recipe.name.lower():
                results.append(recipe)
                continue
            
            # Search in description
            if query_lower in recipe.description.lower():
                results.append(recipe)
                continue
            
            # Search in ingredients
            for ingredient in recipe.ingredients:
                if query_lower in ingredient.lower():
                    results.append(recipe)
                    break
        
        return results

