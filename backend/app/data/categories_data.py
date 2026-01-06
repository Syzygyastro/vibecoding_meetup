from app.models import Category, CategoryInfo

CATEGORIES = [
    CategoryInfo(id=Category.KETO, name="Keto", color="cyan"),
    CategoryInfo(id=Category.VEGAN, name="Vegan", color="green"),
    CategoryInfo(id=Category.VEGETARIAN, name="Vegetarian", color="green"),
    CategoryInfo(id=Category.LOW_CARB, name="Low Carb", color="purple"),
    CategoryInfo(id=Category.HIGH_PROTEIN, name="High Protein", color="magenta"),
    CategoryInfo(id=Category.PALEO, name="Paleo", color="yellow"),
    CategoryInfo(id=Category.MEDITERRANEAN, name="Mediterranean", color="cyan"),
    CategoryInfo(id=Category.GLUTEN_FREE, name="Gluten Free", color="purple"),
    CategoryInfo(id=Category.DAIRY_FREE, name="Dairy Free", color="magenta"),
]

