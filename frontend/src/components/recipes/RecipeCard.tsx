import { Link } from 'react-router-dom';
import { Heart, Clock, Users, Flame } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useApp } from '@/context/AppContext';
import type { Recipe } from '@/types';

interface RecipeCardProps {
  recipe: Recipe;
}

const categoryColors: Record<string, string> = {
  keto: 'text-neon-cyan border-neon-cyan/50',
  vegan: 'text-neon-green border-neon-green/50',
  vegetarian: 'text-neon-green border-neon-green/50',
  'low-carb': 'text-neon-purple border-neon-purple/50',
  'high-protein': 'text-neon-magenta border-neon-magenta/50',
  paleo: 'text-neon-yellow border-neon-yellow/50',
  mediterranean: 'text-neon-cyan border-neon-cyan/50',
  'gluten-free': 'text-neon-purple border-neon-purple/50',
  'dairy-free': 'text-neon-magenta border-neon-magenta/50',
};

export function RecipeCard({ recipe }: RecipeCardProps) {
  const { toggleFavorite, isFavorite } = useApp();
  const favorite = isFavorite(recipe.id);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(recipe.id);
  };

  return (
    <Link
      to={`/recipe/${recipe.id}`}
      className="cyber-card block rounded-lg overflow-hidden group"
    >
      {/* Image Container */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={recipe.image}
          alt={recipe.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-cyber-black via-transparent to-transparent" />
        
        {/* Favorite Button */}
        <button
          onClick={handleFavoriteClick}
          className={cn(
            "absolute top-3 right-3 p-2 rounded-full transition-all duration-300",
            "bg-cyber-black/60 backdrop-blur-sm",
            favorite
              ? "text-neon-magenta shadow-[0_0_15px_rgba(255,0,170,0.5)]"
              : "text-cyber-light hover:text-neon-magenta"
          )}
        >
          <Heart
            className={cn(
              "w-5 h-5 transition-transform",
              favorite && "fill-current scale-110"
            )}
          />
        </button>

        {/* Calories Badge */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1 px-2 py-1 bg-cyber-black/80 backdrop-blur-sm rounded text-xs font-share-tech">
          <Flame className="w-3 h-3 text-neon-yellow" />
          <span className="text-neon-yellow">{recipe.nutrition.calories}</span>
          <span className="text-cyber-light">cal</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Title */}
        <h3 className="font-orbitron text-lg font-semibold text-white mb-2 line-clamp-1 group-hover:text-neon-cyan transition-colors">
          {recipe.name}
        </h3>

        {/* Description */}
        <p className="text-sm text-cyber-light mb-3 line-clamp-2">
          {recipe.description}
        </p>

        {/* Meta Info */}
        <div className="flex items-center gap-4 mb-3 text-xs text-cyber-light">
          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3 text-neon-cyan" />
            <span>{recipe.prep_time + recipe.cook_time} min</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="w-3 h-3 text-neon-cyan" />
            <span>{recipe.servings} servings</span>
          </div>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap gap-1">
          {recipe.categories.slice(0, 3).map((cat) => (
            <span
              key={cat}
              className={cn(
                "px-2 py-0.5 text-[10px] font-orbitron uppercase tracking-wider border rounded",
                categoryColors[cat] || 'text-cyber-light border-cyber-grid'
              )}
            >
              {cat}
            </span>
          ))}
          {recipe.categories.length > 3 && (
            <span className="px-2 py-0.5 text-[10px] font-orbitron text-cyber-light">
              +{recipe.categories.length - 3}
            </span>
          )}
        </div>
      </div>

      {/* Bottom Glow Line */}
      <div className="h-0.5 bg-gradient-to-r from-transparent via-neon-cyan to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </Link>
  );
}

