from typing import List, Optional
from app.repositories.base_repository import ICategoryRepository
from app.models import Category, CategoryInfo
from app.data import CATEGORIES


class CategoryRepository(ICategoryRepository):
    """Concrete implementation of ICategoryRepository using hardcoded data."""
    
    def __init__(self):
        self._categories = CATEGORIES
    
    def get_all(self) -> List[CategoryInfo]:
        """Get all category information"""
        return self._categories
    
    def get_by_id(self, category_id: Category) -> Optional[CategoryInfo]:
        """Get category info by ID"""
        for category in self._categories:
            if category.id == category_id:
                return category
        return None

