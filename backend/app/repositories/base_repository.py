from abc import ABC, abstractmethod
from typing import List, Optional
from app.models import Recipe, Category, CategoryInfo


class IRecipeRepository(ABC):
    """Interface for Recipe data access - follows Interface Segregation Principle"""
    
    @abstractmethod
    def get_all(self) -> List[Recipe]:
        """Get all recipes"""
        pass
    
    @abstractmethod
    def get_by_id(self, recipe_id: str) -> Optional[Recipe]:
        """Get a recipe by its ID"""
        pass
    
    @abstractmethod
    def get_by_category(self, category: Category) -> List[Recipe]:
        """Get recipes by category"""
        pass
    
    @abstractmethod
    def search(self, query: str) -> List[Recipe]:
        """Search recipes by name or ingredients"""
        pass


class ICategoryRepository(ABC):
    """Interface for Category data access"""
    
    @abstractmethod
    def get_all(self) -> List[CategoryInfo]:
        """Get all category information"""
        pass
    
    @abstractmethod
    def get_by_id(self, category_id: Category) -> Optional[CategoryInfo]:
        """Get category info by ID"""
        pass

