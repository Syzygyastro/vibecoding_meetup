from pydantic import BaseModel
from typing import List, Optional
from .category import Category


class Nutrition(BaseModel):
    calories: int
    protein: int
    carbs: int
    fat: int
    fiber: Optional[int] = None
    sugar: Optional[int] = None


class Recipe(BaseModel):
    id: str
    name: str
    description: str
    image: str
    prep_time: int  # in minutes
    cook_time: int  # in minutes
    servings: int
    ingredients: List[str]
    instructions: List[str]
    nutrition: Nutrition
    categories: List[Category]

