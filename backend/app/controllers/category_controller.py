from fastapi import APIRouter, HTTPException
from typing import List
from app.models import Category, CategoryInfo
from app.services import CategoryService
from app.repositories import CategoryRepository

router = APIRouter(prefix="/categories", tags=["categories"])

# Dependency injection - create service with repository
_repository = CategoryRepository()
_service = CategoryService(_repository)


@router.get("/", response_model=List[CategoryInfo])
def get_all_categories():
    """Get all available categories"""
    return _service.get_all_categories()


@router.get("/{category_id}", response_model=CategoryInfo)
def get_category_by_id(category_id: Category):
    """Get a specific category by ID"""
    category = _service.get_category_by_id(category_id)
    if not category:
        raise HTTPException(status_code=404, detail="Category not found")
    return category

