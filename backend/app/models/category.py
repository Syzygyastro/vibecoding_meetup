from enum import Enum
from pydantic import BaseModel
from typing import Literal


class Category(str, Enum):
    KETO = "keto"
    VEGAN = "vegan"
    VEGETARIAN = "vegetarian"
    LOW_CARB = "low-carb"
    HIGH_PROTEIN = "high-protein"
    PALEO = "paleo"
    MEDITERRANEAN = "mediterranean"
    GLUTEN_FREE = "gluten-free"
    DAIRY_FREE = "dairy-free"


class CategoryInfo(BaseModel):
    id: Category
    name: str
    color: Literal["cyan", "magenta", "purple", "yellow", "green"]

