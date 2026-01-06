import { Link } from 'react-router-dom';
import { Heart, Clock, Users, Flame } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useApp } from '@/context/AppContext';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { Recipe } from '@/types';

interface RecipeCardProps {
  recipe: Recipe;
}

const categoryColors: Record<string, string> = {
  keto: 'bg-neon-cyan/20 text-neon-cyan border-neon-cyan/50 hover:bg-neon-cyan/30',
  vegan: 'bg-neon-green/20 text-neon-green border-neon-green/50 hover:bg-neon-green/30',
  vegetarian: 'bg-neon-green/20 text-neon-green border-neon-green/50 hover:bg-neon-green/30',
  'low-carb': 'bg-neon-purple/20 text-neon-purple border-neon-purple/50 hover:bg-neon-purple/30',
  'high-protein': 'bg-neon-magenta/20 text-neon-magenta border-neon-magenta/50 hover:bg-neon-magenta/30',
  paleo: 'bg-neon-yellow/20 text-neon-yellow border-neon-yellow/50 hover:bg-neon-yellow/30',
  mediterranean: 'bg-neon-cyan/20 text-neon-cyan border-neon-cyan/50 hover:bg-neon-cyan/30',
  'gluten-free': 'bg-neon-purple/20 text-neon-purple border-neon-purple/50 hover:bg-neon-purple/30',
  'dairy-free': 'bg-neon-magenta/20 text-neon-magenta border-neon-magenta/50 hover:bg-neon-magenta/30',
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
    <Link to={`/recipe/${recipe.id}`} className="block group">
      <Card className="overflow-hidden bg-gradient-to-br from-cyber-dark/90 to-cyber-darker/95 border-cyber-grid hover:border-neon-cyan/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,240,255,0.2)]">
        {/* Image Container */}
        <div className="relative aspect-[4/3] sm:aspect-video overflow-hidden">
          <img
            src={recipe.image}
            alt={recipe.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-cyber-black via-transparent to-transparent" />

          {/* Favorite Button */}
          <Button
            onClick={handleFavoriteClick}
            variant="ghost"
            size="icon"
            className={cn(
              "absolute top-2 right-2 sm:top-3 sm:right-3 h-8 w-8 sm:h-9 sm:w-9 rounded-full",
              "bg-cyber-black/60 backdrop-blur-sm border border-cyber-grid",
              favorite
                ? "text-neon-magenta border-neon-magenta shadow-[0_0_15px_rgba(255,0,170,0.5)]"
                : "text-cyber-light hover:text-neon-magenta hover:border-neon-magenta/50"
            )}
          >
            <Heart
              className={cn(
                "w-4 h-4 transition-transform",
                favorite && "fill-current scale-110"
              )}
            />
          </Button>

          {/* Calories Badge */}
          <Badge
            variant="outline"
            className="absolute bottom-2 left-2 sm:bottom-3 sm:left-3 bg-cyber-black/80 backdrop-blur-sm border-neon-yellow/50 text-neon-yellow text-[10px] sm:text-xs"
          >
            <Flame className="w-3 h-3 mr-1" />
            {recipe.nutrition.calories} cal
          </Badge>
        </div>

        {/* Content */}
        <CardContent className="p-3 sm:p-4">
          {/* Title */}
          <h3 className="font-orbitron text-sm sm:text-base lg:text-lg font-semibold text-white mb-1.5 sm:mb-2 line-clamp-1 group-hover:text-neon-cyan transition-colors">
            {recipe.name}
          </h3>

          {/* Description */}
          <p className="text-xs sm:text-sm text-cyber-light mb-2 sm:mb-3 line-clamp-2">
            {recipe.description}
          </p>

          {/* Meta Info */}
          <div className="flex items-center gap-3 sm:gap-4 mb-2 sm:mb-3 text-[10px] sm:text-xs text-cyber-light">
            <div className="flex items-center gap-1">
              <Clock className="w-3 h-3 text-neon-cyan" />
              <span>{recipe.prep_time + recipe.cook_time} min</span>
            </div>
            <div className="flex items-center gap-1">
              <Users className="w-3 h-3 text-neon-cyan" />
              <span>{recipe.servings} srv</span>
            </div>
          </div>

          {/* Categories */}
          <div className="flex flex-wrap gap-1">
            {recipe.categories.slice(0, 2).map((cat) => (
              <Badge
                key={cat}
                variant="outline"
                className={cn(
                  "text-[8px] sm:text-[10px] font-orbitron uppercase tracking-wider px-1.5 sm:px-2 py-0",
                  categoryColors[cat] || 'text-cyber-light border-cyber-grid'
                )}
              >
                {cat}
              </Badge>
            ))}
            {recipe.categories.length > 2 && (
              <Badge
                variant="outline"
                className="text-[8px] sm:text-[10px] font-orbitron text-cyber-light border-cyber-grid px-1.5 sm:px-2 py-0"
              >
                +{recipe.categories.length - 2}
              </Badge>
            )}
          </div>
        </CardContent>

        {/* Bottom Glow Line */}
        <div className="h-0.5 bg-gradient-to-r from-transparent via-neon-cyan to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </Card>
    </Link>
  );
}
