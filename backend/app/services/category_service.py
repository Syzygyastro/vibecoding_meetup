from typing import List, Optional
from app.repositories.base_repository import ICategoryRepository
from app.models import Category, CategoryInfo


class CategoryService:
    """Service layer for category business logic."""
    
    def __init__(self, repository: ICategoryRepository):
        self._repository = repository
    
    def get_all_categories(self) -> List[CategoryInfo]:
        """Get all available categories"""
        return self._repository.get_all()
    
    def get_category_by_id(self, category_id: Category) -> Optional[CategoryInfo]:
        """Get a specific category by ID"""
        return self._repository.get_by_id(category_id)

