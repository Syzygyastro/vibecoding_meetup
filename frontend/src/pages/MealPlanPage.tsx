import { useState, useEffect, useMemo } from 'react';
import { Calendar, Trash2, Loader2, Flame, Dumbbell, Wheat, Droplet } from 'lucide-react';
import { api } from '@/services/api';
import { useApp, DAYS_OF_WEEK } from '@/context/AppContext';
import { MealCalendar } from '@/components/meal-plan/MealCalendar';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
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
        <Loader2 className="w-10 h-10 sm:w-12 sm:h-12 text-neon-cyan animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6 sm:space-y-8 px-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4 py-6 sm:py-8">
        <div className="flex items-center gap-2 sm:gap-3">
          <Calendar className="w-6 h-6 sm:w-8 sm:h-8 text-neon-cyan" />
          <div>
            <h1 className="font-orbitron text-2xl sm:text-3xl font-bold text-white">
              MEAL <span className="text-neon-cyan">PLANNER</span>
            </h1>
            <p className="text-cyber-light font-share-tech text-xs sm:text-sm">
              Plan your weekly nutrition intake
            </p>
          </div>
        </div>

        {hasMeals && (
          <Button
            onClick={clearMealPlan}
            variant="outline"
            size="sm"
            className="w-fit border-neon-magenta/50 text-neon-magenta hover:bg-neon-magenta/10 hover:text-neon-magenta font-orbitron text-xs sm:text-sm"
          >
            <Trash2 className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
            CLEAR ALL
          </Button>
        )}
      </div>

      {/* Weekly Summary */}
      <Card className="bg-cyber-dark/50 border-cyber-grid">
        <CardHeader className="pb-2 sm:pb-4">
          <CardTitle className="font-orbitron text-base sm:text-lg text-white flex items-center gap-2">
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-neon-cyan rounded-full animate-pulse" />
            WEEKLY SUMMARY
          </CardTitle>
        </CardHeader>

        <CardContent>
          {hasMeals ? (
            <>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                {/* Calories */}
                <div className="bg-cyber-darker rounded-lg p-3 sm:p-4 border border-cyber-grid">
                  <div className="flex items-center gap-1.5 sm:gap-2 mb-1.5 sm:mb-2">
                    <Flame className="w-4 h-4 sm:w-5 sm:h-5 text-neon-yellow" />
                    <span className="font-orbitron text-[10px] sm:text-xs text-cyber-light">CALORIES</span>
                  </div>
                  <div className="font-orbitron text-xl sm:text-2xl text-neon-yellow">
                    {weeklyNutrition.calories.toLocaleString()}
                  </div>
                  <div className="text-[10px] sm:text-xs text-cyber-light font-share-tech">
                    ~{Math.round(weeklyNutrition.calories / 7)}/day
                  </div>
                </div>

                {/* Protein */}
                <div className="bg-cyber-darker rounded-lg p-3 sm:p-4 border border-cyber-grid">
                  <div className="flex items-center gap-1.5 sm:gap-2 mb-1.5 sm:mb-2">
                    <Dumbbell className="w-4 h-4 sm:w-5 sm:h-5 text-neon-magenta" />
                    <span className="font-orbitron text-[10px] sm:text-xs text-cyber-light">PROTEIN</span>
                  </div>
                  <div className="font-orbitron text-xl sm:text-2xl text-neon-magenta">
                    {weeklyNutrition.protein}g
                  </div>
                  <div className="text-[10px] sm:text-xs text-cyber-light font-share-tech">
                    ~{Math.round(weeklyNutrition.protein / 7)}g/day
                  </div>
                </div>

                {/* Carbs */}
                <div className="bg-cyber-darker rounded-lg p-3 sm:p-4 border border-cyber-grid">
                  <div className="flex items-center gap-1.5 sm:gap-2 mb-1.5 sm:mb-2">
                    <Wheat className="w-4 h-4 sm:w-5 sm:h-5 text-neon-cyan" />
                    <span className="font-orbitron text-[10px] sm:text-xs text-cyber-light">CARBS</span>
                  </div>
                  <div className="font-orbitron text-xl sm:text-2xl text-neon-cyan">
                    {weeklyNutrition.carbs}g
                  </div>
                  <div className="text-[10px] sm:text-xs text-cyber-light font-share-tech">
                    ~{Math.round(weeklyNutrition.carbs / 7)}g/day
                  </div>
                </div>

                {/* Fat */}
                <div className="bg-cyber-darker rounded-lg p-3 sm:p-4 border border-cyber-grid">
                  <div className="flex items-center gap-1.5 sm:gap-2 mb-1.5 sm:mb-2">
                    <Droplet className="w-4 h-4 sm:w-5 sm:h-5 text-neon-purple" />
                    <span className="font-orbitron text-[10px] sm:text-xs text-cyber-light">FAT</span>
                  </div>
                  <div className="font-orbitron text-xl sm:text-2xl text-neon-purple">
                    {weeklyNutrition.fat}g
                  </div>
                  <div className="text-[10px] sm:text-xs text-cyber-light font-share-tech">
                    ~{Math.round(weeklyNutrition.fat / 7)}g/day
                  </div>
                </div>
              </div>

              <div className="mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-cyber-grid">
                <div className="flex items-center justify-between text-xs sm:text-sm">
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
            </>
          ) : (
            <div className="text-center py-6 sm:py-8 text-cyber-light font-share-tech text-sm">
              <p>Add meals to see your weekly nutrition summary</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Calendar */}
      <div>
        <h2 className="font-orbitron text-base sm:text-lg text-white mb-3 sm:mb-4">WEEKLY SCHEDULE</h2>
        <MealCalendar recipes={recipes} />
      </div>

      {/* Tips */}
      <Card className="bg-cyber-dark/50 border-neon-cyan/20">
        <CardHeader className="pb-2">
          <CardTitle className="font-orbitron text-xs sm:text-sm text-neon-cyan">SYSTEM TIPS</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-cyber-light font-share-tech">
            <li className="flex items-start gap-2">
              <span className="text-neon-cyan shrink-0">→</span>
              <span>Click on a recipe card and use the calendar icon to add it to your meal plan</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-neon-cyan shrink-0">→</span>
              <span>Hover over a meal and click X to remove it from the plan</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-neon-cyan shrink-0">→</span>
              <span>Your meal plan is saved locally and will persist between sessions</span>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
