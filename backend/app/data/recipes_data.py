from app.models import Recipe, Nutrition, Category

RECIPES = [
    Recipe(
        id="1",
        name="Grilled Salmon with Avocado Salsa",
        description="Omega-rich salmon topped with fresh avocado salsa, perfect for a heart-healthy dinner.",
        image="https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800",
        prep_time=15,
        cook_time=12,
        servings=4,
        ingredients=[
            "4 salmon fillets (6 oz each)",
            "2 ripe avocados, diced",
            "1 cup cherry tomatoes, halved",
            "1/4 cup red onion, finely diced",
            "2 tbsp fresh cilantro, chopped",
            "2 tbsp lime juice",
            "2 tbsp olive oil",
            "Salt and pepper to taste"
        ],
        instructions=[
            "Preheat grill to medium-high heat.",
            "Season salmon with salt, pepper, and olive oil.",
            "Grill salmon for 4-6 minutes per side until cooked through.",
            "Mix avocado, tomatoes, onion, cilantro, and lime juice.",
            "Top grilled salmon with avocado salsa and serve."
        ],
        nutrition=Nutrition(calories=420, protein=35, carbs=12, fat=28, fiber=7),
        categories=[Category.KETO, Category.HIGH_PROTEIN, Category.PALEO, Category.GLUTEN_FREE, Category.DAIRY_FREE]
    ),
    Recipe(
        id="2",
        name="Quinoa Buddha Bowl",
        description="A colorful, nutrient-packed bowl with quinoa, roasted vegetables, and tahini dressing.",
        image="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800",
        prep_time=20,
        cook_time=25,
        servings=2,
        ingredients=[
            "1 cup quinoa",
            "1 sweet potato, cubed",
            "1 cup chickpeas, drained",
            "2 cups kale, chopped",
            "1 avocado, sliced",
            "1/4 cup tahini",
            "2 tbsp lemon juice",
            "1 clove garlic, minced",
            "Paprika and cumin to taste"
        ],
        instructions=[
            "Cook quinoa according to package instructions.",
            "Roast sweet potato and chickpeas at 400°F for 25 minutes.",
            "Massage kale with a little olive oil and salt.",
            "Whisk tahini, lemon juice, garlic, and water for dressing.",
            "Assemble bowl with quinoa, vegetables, and drizzle with dressing."
        ],
        nutrition=Nutrition(calories=520, protein=18, carbs=65, fat=22, fiber=14),
        categories=[Category.VEGAN, Category.VEGETARIAN, Category.MEDITERRANEAN, Category.DAIRY_FREE]
    ),
    Recipe(
        id="3",
        name="Keto Cauliflower Fried Rice",
        description="A low-carb twist on classic fried rice using cauliflower rice and fresh vegetables.",
        image="https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800",
        prep_time=15,
        cook_time=15,
        servings=4,
        ingredients=[
            "1 large cauliflower head, riced",
            "3 eggs, beaten",
            "1 cup mixed vegetables (peas, carrots, corn)",
            "3 green onions, sliced",
            "3 tbsp coconut aminos",
            "2 tbsp sesame oil",
            "1 tbsp ginger, minced",
            "2 cloves garlic, minced"
        ],
        instructions=[
            "Rice the cauliflower using a food processor.",
            "Heat sesame oil in a large wok over high heat.",
            "Scramble eggs and set aside.",
            "Stir-fry vegetables, garlic, and ginger for 3 minutes.",
            "Add cauliflower rice and coconut aminos, cook 5-7 minutes.",
            "Mix in eggs and green onions, serve hot."
        ],
        nutrition=Nutrition(calories=180, protein=10, carbs=12, fat=11, fiber=4),
        categories=[Category.KETO, Category.LOW_CARB, Category.VEGETARIAN, Category.GLUTEN_FREE, Category.DAIRY_FREE]
    ),
    Recipe(
        id="4",
        name="Mediterranean Chickpea Salad",
        description="Fresh and vibrant salad with chickpeas, cucumber, tomatoes, and feta in lemon dressing.",
        image="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800",
        prep_time=15,
        cook_time=0,
        servings=4,
        ingredients=[
            "2 cans chickpeas, drained",
            "1 cucumber, diced",
            "2 cups cherry tomatoes, halved",
            "1/2 red onion, thinly sliced",
            "1 cup feta cheese, crumbled",
            "1/2 cup kalamata olives",
            "1/4 cup olive oil",
            "3 tbsp lemon juice",
            "2 tbsp fresh oregano"
        ],
        instructions=[
            "Combine chickpeas, cucumber, tomatoes, onion, and olives.",
            "Whisk olive oil, lemon juice, and oregano for dressing.",
            "Toss salad with dressing.",
            "Top with crumbled feta cheese.",
            "Refrigerate for 30 minutes before serving for best flavor."
        ],
        nutrition=Nutrition(calories=380, protein=14, carbs=35, fat=22, fiber=10),
        categories=[Category.VEGETARIAN, Category.MEDITERRANEAN, Category.HIGH_PROTEIN, Category.GLUTEN_FREE]
    ),
    Recipe(
        id="5",
        name="Grilled Chicken with Chimichurri",
        description="Juicy grilled chicken breast topped with vibrant Argentinian chimichurri sauce.",
        image="https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=800",
        prep_time=20,
        cook_time=15,
        servings=4,
        ingredients=[
            "4 chicken breasts",
            "1 cup fresh parsley, chopped",
            "1/4 cup fresh oregano",
            "4 cloves garlic, minced",
            "1/2 cup olive oil",
            "3 tbsp red wine vinegar",
            "1 tsp red pepper flakes",
            "Salt and pepper to taste"
        ],
        instructions=[
            "Pound chicken breasts to even thickness.",
            "Season chicken with salt and pepper.",
            "Blend parsley, oregano, garlic, oil, vinegar, and pepper flakes.",
            "Grill chicken for 6-7 minutes per side.",
            "Let rest 5 minutes, then top with chimichurri sauce."
        ],
        nutrition=Nutrition(calories=350, protein=42, carbs=3, fat=18, fiber=1),
        categories=[Category.KETO, Category.HIGH_PROTEIN, Category.PALEO, Category.GLUTEN_FREE, Category.DAIRY_FREE]
    ),
    Recipe(
        id="6",
        name="Vegan Thai Coconut Curry",
        description="Creamy coconut curry loaded with vegetables and aromatic Thai spices.",
        image="https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=800",
        prep_time=15,
        cook_time=25,
        servings=4,
        ingredients=[
            "2 cans coconut milk",
            "3 tbsp Thai red curry paste",
            "1 block extra-firm tofu, cubed",
            "2 cups broccoli florets",
            "1 red bell pepper, sliced",
            "1 cup snap peas",
            "2 tbsp coconut aminos",
            "Fresh basil and lime for serving"
        ],
        instructions=[
            "Press tofu and cut into cubes.",
            "Sauté curry paste in a large pot for 1 minute.",
            "Add coconut milk and bring to simmer.",
            "Add tofu and vegetables, cook 15-20 minutes.",
            "Season with coconut aminos.",
            "Serve over rice with fresh basil and lime."
        ],
        nutrition=Nutrition(calories=420, protein=16, carbs=22, fat=32, fiber=5),
        categories=[Category.VEGAN, Category.VEGETARIAN, Category.GLUTEN_FREE, Category.DAIRY_FREE]
    ),
    Recipe(
        id="7",
        name="Paleo Beef Stir-Fry",
        description="Quick and flavorful beef stir-fry with colorful vegetables in a savory sauce.",
        image="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800",
        prep_time=15,
        cook_time=12,
        servings=4,
        ingredients=[
            "1.5 lbs flank steak, sliced thin",
            "2 cups broccoli florets",
            "1 red bell pepper, sliced",
            "1 cup mushrooms, sliced",
            "4 tbsp coconut aminos",
            "2 tbsp avocado oil",
            "1 tbsp sesame oil",
            "3 cloves garlic, minced",
            "1 tbsp ginger, grated"
        ],
        instructions=[
            "Slice beef against the grain into thin strips.",
            "Heat avocado oil in wok over high heat.",
            "Stir-fry beef for 2-3 minutes, set aside.",
            "Sauté vegetables with garlic and ginger.",
            "Return beef, add coconut aminos and sesame oil.",
            "Toss everything together and serve immediately."
        ],
        nutrition=Nutrition(calories=380, protein=38, carbs=12, fat=20, fiber=3),
        categories=[Category.PALEO, Category.HIGH_PROTEIN, Category.GLUTEN_FREE, Category.DAIRY_FREE, Category.LOW_CARB]
    ),
    Recipe(
        id="8",
        name="Greek Yogurt Parfait",
        description="Layered parfait with creamy Greek yogurt, fresh berries, and crunchy granola.",
        image="https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800",
        prep_time=10,
        cook_time=0,
        servings=2,
        ingredients=[
            "2 cups Greek yogurt",
            "1 cup mixed berries",
            "1/2 cup granola",
            "2 tbsp honey",
            "2 tbsp chia seeds",
            "1/4 cup sliced almonds",
            "Fresh mint for garnish"
        ],
        instructions=[
            "Layer Greek yogurt in glasses or jars.",
            "Add a layer of mixed berries.",
            "Sprinkle with granola and chia seeds.",
            "Repeat layers.",
            "Drizzle with honey and top with almonds.",
            "Garnish with fresh mint."
        ],
        nutrition=Nutrition(calories=340, protein=20, carbs=42, fat=12, fiber=6, sugar=24),
        categories=[Category.VEGETARIAN, Category.HIGH_PROTEIN]
    ),
    Recipe(
        id="9",
        name="Zucchini Noodles with Pesto",
        description="Light and fresh zucchini noodles tossed in homemade basil pesto.",
        image="https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=800",
        prep_time=15,
        cook_time=5,
        servings=2,
        ingredients=[
            "4 medium zucchini, spiralized",
            "2 cups fresh basil",
            "1/3 cup pine nuts",
            "1/2 cup parmesan cheese",
            "3 cloves garlic",
            "1/2 cup olive oil",
            "Cherry tomatoes for topping",
            "Salt and pepper to taste"
        ],
        instructions=[
            "Spiralize zucchini into noodles.",
            "Blend basil, pine nuts, parmesan, and garlic.",
            "Slowly add olive oil while blending.",
            "Lightly sauté zucchini noodles for 2-3 minutes.",
            "Toss with pesto sauce.",
            "Top with cherry tomatoes and extra parmesan."
        ],
        nutrition=Nutrition(calories=420, protein=12, carbs=14, fat=38, fiber=4),
        categories=[Category.KETO, Category.LOW_CARB, Category.VEGETARIAN, Category.GLUTEN_FREE]
    ),
    Recipe(
        id="10",
        name="Turkey Lettuce Wraps",
        description="Asian-inspired ground turkey in crisp lettuce cups with a tangy sauce.",
        image="https://images.unsplash.com/photo-1529059997568-3d847b1154f0?w=800",
        prep_time=10,
        cook_time=15,
        servings=4,
        ingredients=[
            "1.5 lbs ground turkey",
            "1 head butter lettuce",
            "1 cup water chestnuts, diced",
            "3 green onions, sliced",
            "3 tbsp coconut aminos",
            "1 tbsp rice vinegar",
            "1 tbsp sesame oil",
            "2 cloves garlic, minced",
            "1 tsp ginger, grated"
        ],
        instructions=[
            "Brown ground turkey in a large skillet.",
            "Add garlic, ginger, and water chestnuts.",
            "Pour in coconut aminos and rice vinegar.",
            "Cook until sauce thickens slightly.",
            "Separate lettuce leaves into cups.",
            "Fill lettuce cups with turkey mixture.",
            "Garnish with green onions and sesame oil."
        ],
        nutrition=Nutrition(calories=280, protein=32, carbs=8, fat=14, fiber=2),
        categories=[Category.KETO, Category.LOW_CARB, Category.HIGH_PROTEIN, Category.PALEO, Category.GLUTEN_FREE, Category.DAIRY_FREE]
    ),
    Recipe(
        id="11",
        name="Overnight Chia Pudding",
        description="Creamy make-ahead chia pudding with coconut milk and fresh mango.",
        image="https://images.unsplash.com/photo-1541658016709-82535e94bc69?w=800",
        prep_time=10,
        cook_time=0,
        servings=2,
        ingredients=[
            "1/3 cup chia seeds",
            "1.5 cups coconut milk",
            "2 tbsp maple syrup",
            "1 tsp vanilla extract",
            "1 ripe mango, diced",
            "2 tbsp coconut flakes",
            "Fresh berries for topping"
        ],
        instructions=[
            "Mix chia seeds, coconut milk, maple syrup, and vanilla.",
            "Stir well to prevent clumping.",
            "Refrigerate overnight or at least 4 hours.",
            "Stir pudding and divide into bowls.",
            "Top with fresh mango, berries, and coconut flakes."
        ],
        nutrition=Nutrition(calories=320, protein=8, carbs=38, fat=18, fiber=12, sugar=20),
        categories=[Category.VEGAN, Category.VEGETARIAN, Category.GLUTEN_FREE, Category.DAIRY_FREE]
    ),
    Recipe(
        id="12",
        name="Baked Cod with Lemon Herbs",
        description="Flaky white cod baked with fresh herbs, lemon, and a touch of butter.",
        image="https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=800",
        prep_time=10,
        cook_time=18,
        servings=4,
        ingredients=[
            "4 cod fillets (6 oz each)",
            "2 tbsp butter, melted",
            "2 lemons, sliced",
            "4 sprigs fresh thyme",
            "2 tbsp fresh parsley, chopped",
            "3 cloves garlic, minced",
            "Salt and pepper to taste",
            "Capers for garnish"
        ],
        instructions=[
            "Preheat oven to 400°F.",
            "Place cod fillets on a lined baking sheet.",
            "Brush with melted butter and season.",
            "Top with lemon slices, thyme, and garlic.",
            "Bake for 15-18 minutes until flaky.",
            "Garnish with parsley and capers."
        ],
        nutrition=Nutrition(calories=220, protein=32, carbs=4, fat=8, fiber=1),
        categories=[Category.KETO, Category.LOW_CARB, Category.HIGH_PROTEIN, Category.MEDITERRANEAN, Category.GLUTEN_FREE]
    ),
    Recipe(
        id="13",
        name="Sweet Potato Black Bean Tacos",
        description="Hearty vegetarian tacos with roasted sweet potato, black beans, and avocado crema.",
        image="https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=800",
        prep_time=15,
        cook_time=25,
        servings=4,
        ingredients=[
            "2 large sweet potatoes, cubed",
            "1 can black beans, drained",
            "8 corn tortillas",
            "1 avocado",
            "1/2 cup Greek yogurt",
            "1 lime, juiced",
            "1 cup red cabbage, shredded",
            "1 tsp cumin",
            "1 tsp smoked paprika",
            "Fresh cilantro"
        ],
        instructions=[
            "Roast sweet potatoes with cumin and paprika at 425°F for 25 minutes.",
            "Warm black beans in a small pot.",
            "Blend avocado, yogurt, and lime for crema.",
            "Warm tortillas on a dry skillet.",
            "Assemble tacos with sweet potato, beans, cabbage.",
            "Drizzle with avocado crema and cilantro."
        ],
        nutrition=Nutrition(calories=380, protein=12, carbs=58, fat=12, fiber=14),
        categories=[Category.VEGETARIAN, Category.GLUTEN_FREE]
    ),
    Recipe(
        id="14",
        name="Egg White Veggie Omelette",
        description="Fluffy egg white omelette loaded with spinach, mushrooms, and bell peppers.",
        image="https://images.unsplash.com/photo-1525351484163-7529414344d8?w=800",
        prep_time=10,
        cook_time=8,
        servings=1,
        ingredients=[
            "4 egg whites",
            "1 cup fresh spinach",
            "1/2 cup mushrooms, sliced",
            "1/4 cup bell pepper, diced",
            "2 tbsp feta cheese",
            "1 tbsp olive oil",
            "Fresh herbs (chives, dill)",
            "Salt and pepper to taste"
        ],
        instructions=[
            "Whisk egg whites with salt and pepper.",
            "Heat olive oil in a non-stick pan.",
            "Sauté vegetables until tender.",
            "Pour egg whites over vegetables.",
            "Cook until edges set, then fold omelette.",
            "Top with feta and fresh herbs."
        ],
        nutrition=Nutrition(calories=180, protein=18, carbs=6, fat=10, fiber=2),
        categories=[Category.KETO, Category.LOW_CARB, Category.HIGH_PROTEIN, Category.VEGETARIAN, Category.GLUTEN_FREE]
    ),
    Recipe(
        id="15",
        name="Avocado Tuna Salad",
        description="Creamy tuna salad made with mashed avocado instead of mayo, served over greens.",
        image="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800",
        prep_time=10,
        cook_time=0,
        servings=2,
        ingredients=[
            "2 cans tuna, drained",
            "1 ripe avocado, mashed",
            "2 tbsp red onion, diced",
            "1 stalk celery, diced",
            "1 tbsp lemon juice",
            "1 tsp dijon mustard",
            "Mixed greens for serving",
            "Cherry tomatoes",
            "Salt and pepper to taste"
        ],
        instructions=[
            "Drain tuna and place in a bowl.",
            "Mash avocado and add to tuna.",
            "Mix in onion, celery, lemon juice, and mustard.",
            "Season with salt and pepper.",
            "Serve over mixed greens with cherry tomatoes."
        ],
        nutrition=Nutrition(calories=320, protein=36, carbs=10, fat=16, fiber=6),
        categories=[Category.KETO, Category.LOW_CARB, Category.HIGH_PROTEIN, Category.PALEO, Category.GLUTEN_FREE, Category.DAIRY_FREE]
    ),
    Recipe(
        id="16",
        name="Mushroom Cauliflower Risotto",
        description="Creamy, low-carb risotto using cauliflower rice with earthy mushrooms and parmesan.",
        image="https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=800",
        prep_time=15,
        cook_time=20,
        servings=4,
        ingredients=[
            "1 large cauliflower head, riced",
            "2 cups mixed mushrooms, sliced",
            "1/2 cup parmesan cheese, grated",
            "1/2 cup vegetable broth",
            "3 tbsp butter",
            "3 cloves garlic, minced",
            "1/4 cup white wine",
            "Fresh thyme and parsley"
        ],
        instructions=[
            "Rice cauliflower in a food processor.",
            "Sauté mushrooms in butter until golden.",
            "Add garlic and cook 1 minute.",
            "Add cauliflower rice and wine, stir well.",
            "Pour in broth and simmer until absorbed.",
            "Stir in parmesan and fresh herbs."
        ],
        nutrition=Nutrition(calories=220, protein=10, carbs=14, fat=15, fiber=4),
        categories=[Category.KETO, Category.LOW_CARB, Category.VEGETARIAN, Category.GLUTEN_FREE]
    ),
    Recipe(
        id="17",
        name="Spicy Shrimp Skewers",
        description="Grilled shrimp skewers with a spicy garlic lime marinade, perfect for summer.",
        image="https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=800",
        prep_time=20,
        cook_time=8,
        servings=4,
        ingredients=[
            "1.5 lbs large shrimp, peeled",
            "3 tbsp olive oil",
            "4 cloves garlic, minced",
            "2 limes, juiced",
            "1 tsp cayenne pepper",
            "1 tsp smoked paprika",
            "Fresh cilantro",
            "Wooden skewers, soaked"
        ],
        instructions=[
            "Mix olive oil, garlic, lime juice, and spices.",
            "Marinate shrimp for 15 minutes.",
            "Thread shrimp onto soaked skewers.",
            "Grill over medium-high heat 3-4 minutes per side.",
            "Garnish with fresh cilantro and lime wedges."
        ],
        nutrition=Nutrition(calories=240, protein=32, carbs=4, fat=11, fiber=0),
        categories=[Category.KETO, Category.LOW_CARB, Category.HIGH_PROTEIN, Category.PALEO, Category.GLUTEN_FREE, Category.DAIRY_FREE]
    ),
    Recipe(
        id="18",
        name="Green Smoothie Bowl",
        description="Nutrient-dense smoothie bowl with spinach, banana, and superfood toppings.",
        image="https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?w=800",
        prep_time=10,
        cook_time=0,
        servings=1,
        ingredients=[
            "2 cups fresh spinach",
            "1 frozen banana",
            "1/2 cup frozen mango",
            "1/2 cup almond milk",
            "1 tbsp almond butter",
            "1 tbsp hemp seeds",
            "Fresh berries for topping",
            "Granola and coconut flakes"
        ],
        instructions=[
            "Blend spinach, banana, mango, and almond milk.",
            "Pour into a bowl.",
            "Top with almond butter, hemp seeds, berries.",
            "Add granola and coconut flakes.",
            "Serve immediately."
        ],
        nutrition=Nutrition(calories=380, protein=12, carbs=52, fat=16, fiber=10, sugar=28),
        categories=[Category.VEGAN, Category.VEGETARIAN, Category.GLUTEN_FREE, Category.DAIRY_FREE]
    )
]

