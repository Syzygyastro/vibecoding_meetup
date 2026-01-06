# CyberFood - Health Recipe Aggregator

A cyberpunk-styled health recipe aggregator built with Vite + React + TypeScript for the frontend and FastAPI for the backend.

## Features

- **Recipe Browsing**: Browse 18 healthy recipes with beautiful cyberpunk UI
- **Search & Filter**: Search by name, ingredients, or description; filter by health categories
- **Nutrition Display**: Futuristic HUD-style nutrition panels for each recipe
- **Favorites**: Save your favorite recipes (persisted in localStorage)
- **Meal Planning**: 7-day meal planner with weekly nutrition summary

## Tech Stack

### Frontend
- **Vite** - Fast build tool
- **React 19** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS v4** - Styling with custom cyberpunk theme
- **React Router** - Client-side routing
- **Lucide React** - Icons

### Backend
- **FastAPI** - Modern Python web framework
- **Pydantic** - Data validation
- **SOLID Principles** - Clean architecture with Controller-Service-Repository pattern

## Project Structure

```
├── frontend/               # React frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Page components
│   │   ├── context/        # React Context (favorites, meal plan)
│   │   ├── services/       # API client
│   │   ├── types/          # TypeScript types
│   │   └── lib/            # Utilities
│   └── ...
│
├── backend/                # FastAPI backend
│   └── app/
│       ├── controllers/    # HTTP request handlers
│       ├── services/       # Business logic
│       ├── repositories/   # Data access layer
│       ├── models/         # Pydantic models
│       └── data/           # Hardcoded recipe data
│
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18+
- Python 3.10+

### Backend Setup

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run the server
uvicorn app.main:app --reload --port 8000
```

The API will be available at `http://localhost:8000`

### Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Run the development server
npm run dev
```

The frontend will be available at `http://localhost:5173`

## API Endpoints

### Recipes
- `GET /api/recipes/` - Get all recipes
- `GET /api/recipes/{id}` - Get recipe by ID
- `GET /api/recipes/search?q={query}` - Search recipes
- `GET /api/recipes/filter` - Filter recipes by multiple criteria
- `GET /api/recipes/category/{category}` - Get recipes by category
- `POST /api/recipes/nutrition-summary` - Calculate total nutrition for recipe IDs

### Categories
- `GET /api/categories/` - Get all categories
- `GET /api/categories/{id}` - Get category by ID

## Health Categories

- Keto
- Vegan
- Vegetarian
- Low-Carb
- High-Protein
- Paleo
- Mediterranean
- Gluten-Free
- Dairy-Free

## Cyberpunk Design System

### Colors
- **Background**: Deep Black (#0a0a0f)
- **Neon Cyan**: #00f0ff
- **Hot Pink**: #ff00aa
- **Electric Purple**: #9d00ff
- **Neon Yellow**: #f0ff00
- **Neon Green**: #00ff9d

### Fonts
- **Headings**: Orbitron
- **Body**: Share Tech Mono

### Effects
- Neon glow shadows
- CRT scanlines overlay
- Glitch text animation
- Geometric grid background

## License

MIT

