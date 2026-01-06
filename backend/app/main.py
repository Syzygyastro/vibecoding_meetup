from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.controllers import recipe_router, category_router

app = FastAPI(
    title="Cyberpunk Recipe Aggregator API",
    description="A health-focused recipe API with cyberpunk aesthetics",
    version="1.0.0"
)

# Configure CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",  # Vite dev server
        "http://localhost:3000",
        "http://127.0.0.1:5173",
        "http://127.0.0.1:3000"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register routers
app.include_router(recipe_router, prefix="/api")
app.include_router(category_router, prefix="/api")


@app.get("/")
def root():
    """Health check endpoint"""
    return {
        "status": "online",
        "message": "Cyberpunk Recipe Aggregator API",
        "version": "1.0.0"
    }


@app.get("/api/health")
def health_check():
    """API health check"""
    return {"status": "healthy"}

