from fastapi import APIRouter, HTTPException, Query
from typing import List, Optional
from app.models import Recipe, Category
from app.services import RecipeService
from app.repositories import RecipeRepository

router = APIRouter(prefix="/recipes", tags=["recipes"])

# Dependency injection - create service with repository
_repository = RecipeRepository()
_service = RecipeService(_repository)


@router.get("/", response_model=List[Recipe])
def get_all_recipes():
    """Get all recipes"""
    return _service.get_all_recipes()


@router.get("/search", response_model=List[Recipe])
def search_recipes(q: str = Query(..., min_length=2, description="Search query")):
    """Search recipes by name, description, or ingredients"""
    return _service.search_recipes(q)


@router.get("/filter", response_model=List[Recipe])
def filter_recipes(
    categories: Optional[List[Category]] = Query(None, description="Filter by categories"),
    search: Optional[str] = Query(None, description="Search query"),
    max_prep_time: Optional[int] = Query(None, ge=0, description="Maximum prep time in minutes"),
    max_cook_time: Optional[int] = Query(None, ge=0, description="Maximum cook time in minutes"),
    max_calories: Optional[int] = Query(None, ge=0, description="Maximum calories")
):
    """Filter recipes by multiple criteria"""
    return _service.filter_recipes(
        categories=categories,
        search_query=search,
        max_prep_time=max_prep_time,
        max_cook_time=max_cook_time,
        max_calories=max_calories
    )


@router.get("/category/{category}", response_model=List[Recipe])
def get_recipes_by_category(category: Category):
    """Get all recipes in a specific category"""
    return _service.get_recipes_by_category(category)


@router.get("/{recipe_id}", response_model=Recipe)
def get_recipe_by_id(recipe_id: str):
    """Get a specific recipe by ID"""
    recipe = _service.get_recipe_by_id(recipe_id)
    if not recipe:
        raise HTTPException(status_code=404, detail="Recipe not found")
    return recipe


@router.post("/nutrition-summary")
def calculate_nutrition_summary(recipe_ids: List[str]):
    """Calculate total nutrition for a list of recipes (for meal planning)"""
    return _service.calculate_meal_plan_nutrition(recipe_ids)

