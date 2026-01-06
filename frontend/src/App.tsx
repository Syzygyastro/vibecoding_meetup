import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from '@/context/AppContext';
import { NavBar } from '@/components/layout/NavBar';
import { HomePage } from '@/pages/HomePage';
import { RecipeDetailPage } from '@/pages/RecipeDetailPage';
import { FavoritesPage } from '@/pages/FavoritesPage';
import { MealPlanPage } from '@/pages/MealPlanPage';

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-cyber-black cyber-grid-bg">
          <NavBar />
          <main className="pt-20 pb-12 max-w-7xl mx-auto">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/recipe/:id" element={<RecipeDetailPage />} />
              <Route path="/favorites" element={<FavoritesPage />} />
              <Route path="/meal-plan" element={<MealPlanPage />} />
            </Routes>
          </main>
          
          {/* Global scanline effect */}
          <div className="fixed inset-0 pointer-events-none z-[9999] opacity-[0.03]">
            <div className="w-full h-full bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(0,240,255,0.1)_2px,rgba(0,240,255,0.1)_4px)]" />
          </div>
        </div>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
