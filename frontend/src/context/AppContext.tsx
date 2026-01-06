import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { MealPlan } from '@/types';

interface AppContextType {
  favorites: string[];
  mealPlan: MealPlan;
  addFavorite: (recipeId: string) => void;
  removeFavorite: (recipeId: string) => void;
  toggleFavorite: (recipeId: string) => void;
  isFavorite: (recipeId: string) => boolean;
  addToMealPlan: (day: string, recipeId: string) => void;
  removeFromMealPlan: (day: string, recipeId: string) => void;
  clearMealPlan: () => void;
  getMealPlanForDay: (day: string) => string[];
}

const AppContext = createContext<AppContextType | null>(null);

const FAVORITES_KEY = 'cyberfood_favorites';
const MEAL_PLAN_KEY = 'cyberfood_meal_plan';

const DAYS_OF_WEEK = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

function getInitialFavorites(): string[] {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem(FAVORITES_KEY);
  return stored ? JSON.parse(stored) : [];
}

function getInitialMealPlan(): MealPlan {
  if (typeof window === 'undefined') {
    return DAYS_OF_WEEK.reduce((acc, day) => ({ ...acc, [day]: [] }), {});
  }
  const stored = localStorage.getItem(MEAL_PLAN_KEY);
  if (stored) {
    return JSON.parse(stored);
  }
  return DAYS_OF_WEEK.reduce((acc, day) => ({ ...acc, [day]: [] }), {});
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<string[]>(getInitialFavorites);
  const [mealPlan, setMealPlan] = useState<MealPlan>(getInitialMealPlan);

  // Persist favorites to localStorage
  useEffect(() => {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  }, [favorites]);

  // Persist meal plan to localStorage
  useEffect(() => {
    localStorage.setItem(MEAL_PLAN_KEY, JSON.stringify(mealPlan));
  }, [mealPlan]);

  const addFavorite = (recipeId: string) => {
    setFavorites((prev) => {
      if (prev.includes(recipeId)) return prev;
      return [...prev, recipeId];
    });
  };

  const removeFavorite = (recipeId: string) => {
    setFavorites((prev) => prev.filter((id) => id !== recipeId));
  };

  const toggleFavorite = (recipeId: string) => {
    if (favorites.includes(recipeId)) {
      removeFavorite(recipeId);
    } else {
      addFavorite(recipeId);
    }
  };

  const isFavorite = (recipeId: string) => favorites.includes(recipeId);

  const addToMealPlan = (day: string, recipeId: string) => {
    setMealPlan((prev) => ({
      ...prev,
      [day]: [...(prev[day] || []), recipeId],
    }));
  };

  const removeFromMealPlan = (day: string, recipeId: string) => {
    setMealPlan((prev) => ({
      ...prev,
      [day]: (prev[day] || []).filter((id) => id !== recipeId),
    }));
  };

  const clearMealPlan = () => {
    setMealPlan(DAYS_OF_WEEK.reduce((acc, day) => ({ ...acc, [day]: [] }), {}));
  };

  const getMealPlanForDay = (day: string) => mealPlan[day] || [];

  return (
    <AppContext.Provider
      value={{
        favorites,
        mealPlan,
        addFavorite,
        removeFavorite,
        toggleFavorite,
        isFavorite,
        addToMealPlan,
        removeFromMealPlan,
        clearMealPlan,
        getMealPlanForDay,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}

export { DAYS_OF_WEEK };

