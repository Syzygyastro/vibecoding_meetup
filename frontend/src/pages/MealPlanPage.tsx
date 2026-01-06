import { useState, useEffect, useMemo } from 'react';
import { Calendar, Trash2, Loader2, Flame, Dumbbell, Wheat, Droplet } from 'lucide-react';
import { api } from '@/services/api';
import { useApp, DAYS_OF_WEEK } from '@/context/AppContext';
import { MealCalendar } from '@/components/meal-plan/MealCalendar';
import { cn } from '@/lib/utils';
import type { Recipe } from '@/types';

export function MealPlanPage() {
  const { mealPlan, clearMealPlan } = useApp();
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchRecipes() {
      try {
        const data = await api.getAllRecipes();
        setRecipes(data);
      } catch (err) {
        console.error('Failed to fetch recipes:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchRecipes();
  }, []);

  // Calculate weekly nutrition summary
  const weeklyNutrition = useMemo(() => {
    const summary = {
      calories: 0,
      protein: 0,
      carbs: 0,
      fat: 0,
      mealCount: 0,
    };

    DAYS_OF_WEEK.forEach((day) => {
      const dayRecipeIds = mealPlan[day] || [];
      dayRecipeIds.forEach((id) => {
        const recipe = recipes.find((r) => r.id === id);
        if (recipe) {
          summary.calories += recipe.nutrition.calories;
          summary.protein += recipe.nutrition.protein;
          summary.carbs += recipe.nutrition.carbs;
          summary.fat += recipe.nutrition.fat;
          summary.mealCount++;
        }
      });
    });

    return summary;
  }, [mealPlan, recipes]);

  const hasMeals = weeklyNutrition.mealCount > 0;

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-neon-cyan animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-8 px-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 py-8">
        <div className="flex items-center gap-3">
          <Calendar className="w-8 h-8 text-neon-cyan" />
          <div>
            <h1 className="font-orbitron text-3xl font-bold text-white">
              MEAL <span className="text-neon-cyan">PLANNER</span>
            </h1>
            <p className="text-cyber-light font-share-tech text-sm">
              Plan your weekly nutrition intake
            </p>
          </div>
        </div>

        {hasMeals && (
          <button
            onClick={clearMealPlan}
            className="flex items-center gap-2 px-4 py-2 border border-neon-magenta/50 rounded text-neon-magenta hover:bg-neon-magenta/10 transition-colors font-orbitron text-sm"
          >
            <Trash2 className="w-4 h-4" />
            CLEAR ALL
          </button>
        )}
      </div>

      {/* Weekly Summary */}
      <div className="cyber-card p-6 rounded-lg">
        <h2 className="font-orbitron text-lg text-white mb-4 flex items-center gap-2">
          <span className="w-2 h-2 bg-neon-cyan rounded-full animate-pulse" />
          WEEKLY SUMMARY
        </h2>

        {hasMeals ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {/* Calories */}
            <div className="bg-cyber-darker rounded-lg p-4 border border-cyber-grid">
              <div className="flex items-center gap-2 mb-2">
                <Flame className="w-5 h-5 text-neon-yellow" />
                <span className="font-orbitron text-xs text-cyber-light">CALORIES</span>
              </div>
              <div className="font-orbitron text-2xl text-neon-yellow">
                {weeklyNutrition.calories.toLocaleString()}
              </div>
              <div className="text-xs text-cyber-light font-share-tech">
                ~{Math.round(weeklyNutrition.calories / 7)}/day
              </div>
            </div>

            {/* Protein */}
            <div className="bg-cyber-darker rounded-lg p-4 border border-cyber-grid">
              <div className="flex items-center gap-2 mb-2">
                <Dumbbell className="w-5 h-5 text-neon-magenta" />
                <span className="font-orbitron text-xs text-cyber-light">PROTEIN</span>
              </div>
              <div className="font-orbitron text-2xl text-neon-magenta">
                {weeklyNutrition.protein}g
              </div>
              <div className="text-xs text-cyber-light font-share-tech">
                ~{Math.round(weeklyNutrition.protein / 7)}g/day
              </div>
            </div>

            {/* Carbs */}
            <div className="bg-cyber-darker rounded-lg p-4 border border-cyber-grid">
              <div className="flex items-center gap-2 mb-2">
                <Wheat className="w-5 h-5 text-neon-cyan" />
                <span className="font-orbitron text-xs text-cyber-light">CARBS</span>
              </div>
              <div className="font-orbitron text-2xl text-neon-cyan">
                {weeklyNutrition.carbs}g
              </div>
              <div className="text-xs text-cyber-light font-share-tech">
                ~{Math.round(weeklyNutrition.carbs / 7)}g/day
              </div>
            </div>

            {/* Fat */}
            <div className="bg-cyber-darker rounded-lg p-4 border border-cyber-grid">
              <div className="flex items-center gap-2 mb-2">
                <Droplet className="w-5 h-5 text-neon-purple" />
                <span className="font-orbitron text-xs text-cyber-light">FAT</span>
              </div>
              <div className="font-orbitron text-2xl text-neon-purple">
                {weeklyNutrition.fat}g
              </div>
              <div className="text-xs text-cyber-light font-share-tech">
                ~{Math.round(weeklyNutrition.fat / 7)}g/day
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-8 text-cyber-light font-share-tech">
            <p>Add meals to see your weekly nutrition summary</p>
          </div>
        )}

        {hasMeals && (
          <div className="mt-4 pt-4 border-t border-cyber-grid">
            <div className="flex items-center justify-between text-sm">
              <span className="text-cyber-light font-share-tech">
                Total meals planned:
              </span>
              <span className={cn(
                "font-orbitron",
                weeklyNutrition.mealCount >= 14 ? "text-neon-green" : "text-neon-cyan"
              )}>
                {weeklyNutrition.mealCount} meals
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Calendar */}
      <div>
        <h2 className="font-orbitron text-lg text-white mb-4">WEEKLY SCHEDULE</h2>
        <MealCalendar recipes={recipes} />
      </div>

      {/* Tips */}
      <div className="cyber-card p-6 rounded-lg border-neon-cyan/20">
        <h3 className="font-orbitron text-sm text-neon-cyan mb-3">SYSTEM TIPS</h3>
        <ul className="space-y-2 text-sm text-cyber-light font-share-tech">
          <li className="flex items-start gap-2">
            <span className="text-neon-cyan">→</span>
            Click on a recipe card and use the calendar icon to add it to your meal plan
          </li>
          <li className="flex items-start gap-2">
            <span className="text-neon-cyan">→</span>
            Hover over a meal and click X to remove it from the plan
          </li>
          <li className="flex items-start gap-2">
            <span className="text-neon-cyan">→</span>
            Your meal plan is saved locally and will persist between sessions
          </li>
        </ul>
      </div>
    </div>
  );
}

