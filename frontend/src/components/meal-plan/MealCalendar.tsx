import { X, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { useApp, DAYS_OF_WEEK } from '@/context/AppContext';
import type { Recipe } from '@/types';

interface MealCalendarProps {
  recipes: Recipe[];
}

export function MealCalendar({ recipes }: MealCalendarProps) {
  const { getMealPlanForDay, removeFromMealPlan } = useApp();

  const getRecipeById = (id: string) => recipes.find((r) => r.id === id);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-4">
      {DAYS_OF_WEEK.map((day) => {
        const dayRecipeIds = getMealPlanForDay(day);
        const dayRecipes = dayRecipeIds
          .map(getRecipeById)
          .filter((r): r is Recipe => r !== undefined);

        return (
          <div
            key={day}
            className={cn(
              "cyber-card rounded-lg p-4 min-h-[200px] flex flex-col",
              dayRecipes.length > 0 && "border-neon-cyan/30"
            )}
          >
            {/* Day Header */}
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-cyber-grid">
              <span className="font-orbitron text-sm text-neon-cyan tracking-wider">
                {day.slice(0, 3).toUpperCase()}
              </span>
              {dayRecipes.length > 0 && (
                <span className="text-xs text-cyber-light font-share-tech">
                  {dayRecipes.reduce((sum, r) => sum + r.nutrition.calories, 0)} cal
                </span>
              )}
            </div>

            {/* Meals */}
            <div className="flex-1 space-y-2">
              {dayRecipes.length > 0 ? (
                dayRecipes.map((recipe, index) => (
                  <div
                    key={`${recipe.id}-${index}`}
                    className="group relative bg-cyber-darker rounded p-2 border border-cyber-grid hover:border-neon-cyan/50 transition-colors"
                  >
                    <Link
                      to={`/recipe/${recipe.id}`}
                      className="block text-sm text-cyber-light hover:text-neon-cyan font-share-tech line-clamp-2"
                    >
                      {recipe.name}
                    </Link>
                    <button
                      onClick={() => removeFromMealPlan(day, recipe.id)}
                      className="absolute -top-1 -right-1 p-1 bg-cyber-black rounded-full border border-cyber-grid opacity-0 group-hover:opacity-100 transition-opacity hover:border-neon-magenta hover:text-neon-magenta"
                    >
                      <X className="w-3 h-3" />
                    </button>
                    <div className="text-[10px] text-cyber-light/60 mt-1">
                      {recipe.nutrition.calories} cal
                    </div>
                  </div>
                ))
              ) : (
                <Link
                  to="/"
                  className="flex-1 flex flex-col items-center justify-center text-cyber-grid hover:text-neon-cyan/50 transition-colors group"
                >
                  <Plus className="w-8 h-8 mb-1 group-hover:scale-110 transition-transform" />
                  <span className="text-xs font-share-tech">Add meal</span>
                </Link>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

