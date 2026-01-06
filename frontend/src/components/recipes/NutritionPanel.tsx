import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { Nutrition } from '@/types';

interface NutritionPanelProps {
  nutrition: Nutrition;
  className?: string;
}

interface NutritionBarProps {
  label: string;
  value: number;
  max: number;
  color: 'cyan' | 'magenta' | 'purple' | 'yellow' | 'green';
  unit?: string;
}

const colorStyles = {
  cyan: {
    bar: 'bg-neon-cyan',
    text: 'text-neon-cyan',
    glow: 'shadow-[0_0_10px_rgba(0,240,255,0.5)]',
  },
  magenta: {
    bar: 'bg-neon-magenta',
    text: 'text-neon-magenta',
    glow: 'shadow-[0_0_10px_rgba(255,0,170,0.5)]',
  },
  purple: {
    bar: 'bg-neon-purple',
    text: 'text-neon-purple',
    glow: 'shadow-[0_0_10px_rgba(157,0,255,0.5)]',
  },
  yellow: {
    bar: 'bg-neon-yellow',
    text: 'text-neon-yellow',
    glow: 'shadow-[0_0_10px_rgba(240,255,0,0.5)]',
  },
  green: {
    bar: 'bg-neon-green',
    text: 'text-neon-green',
    glow: 'shadow-[0_0_10px_rgba(0,255,157,0.5)]',
  },
};

function NutritionBar({ label, value, max, color, unit = 'g' }: NutritionBarProps) {
  const percentage = Math.min((value / max) * 100, 100);
  const styles = colorStyles[color];

  return (
    <div className="space-y-1">
      <div className="flex justify-between items-center">
        <span className="font-orbitron text-[10px] sm:text-xs tracking-wider text-cyber-light uppercase">
          {label}
        </span>
        <span className={cn('font-share-tech text-xs sm:text-sm', styles.text)}>
          {value}{unit}
        </span>
      </div>
      <div className="h-1.5 sm:h-2 bg-cyber-grid rounded-full overflow-hidden">
        <div
          className={cn(
            'h-full rounded-full transition-all duration-500 progress-glow',
            styles.bar,
            styles.glow
          )}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

export function NutritionPanel({ nutrition, className }: NutritionPanelProps) {
  return (
    <Card className={cn('relative overflow-hidden bg-cyber-dark/50 border-cyber-grid', className)}>
      {/* Corner accents */}
      <div className="absolute top-0 left-0 w-3 h-3 sm:w-4 sm:h-4 border-t-2 border-l-2 border-neon-cyan" />
      <div className="absolute top-0 right-0 w-3 h-3 sm:w-4 sm:h-4 border-t-2 border-r-2 border-neon-cyan" />
      <div className="absolute bottom-0 left-0 w-3 h-3 sm:w-4 sm:h-4 border-b-2 border-l-2 border-neon-cyan" />
      <div className="absolute bottom-0 right-0 w-3 h-3 sm:w-4 sm:h-4 border-b-2 border-r-2 border-neon-cyan" />

      <CardHeader className="pb-2 sm:pb-4">
        <CardTitle className="flex items-center gap-2 sm:gap-3">
          <div className="relative">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded border border-neon-cyan flex items-center justify-center">
              <span className="font-orbitron text-neon-cyan text-sm sm:text-lg">N</span>
            </div>
            <div className="absolute -top-1 -right-1 w-1.5 h-1.5 sm:w-2 sm:h-2 bg-neon-cyan rounded-full animate-pulse" />
          </div>
          <div>
            <h3 className="font-orbitron text-sm sm:text-base text-white tracking-wider">NUTRITION HUD</h3>
            <p className="text-[10px] sm:text-xs text-cyber-light font-share-tech">Per Serving Analysis</p>
          </div>
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4 sm:space-y-6">
        {/* Calories - Featured */}
        <div className="p-3 sm:p-4 bg-cyber-darker rounded-lg border border-cyber-grid">
          <div className="flex items-center justify-between">
            <span className="font-orbitron text-xs sm:text-sm text-cyber-light">CALORIES</span>
            <div className="flex items-baseline gap-1">
              <span className="font-orbitron text-2xl sm:text-3xl text-neon-yellow">
                {nutrition.calories}
              </span>
              <span className="text-cyber-light text-xs sm:text-sm">kcal</span>
            </div>
          </div>
        </div>

        {/* Macro Bars */}
        <div className="space-y-3 sm:space-y-4">
          <NutritionBar
            label="Protein"
            value={nutrition.protein}
            max={50}
            color="magenta"
          />
          <NutritionBar
            label="Carbohydrates"
            value={nutrition.carbs}
            max={100}
            color="cyan"
          />
          <NutritionBar
            label="Fat"
            value={nutrition.fat}
            max={65}
            color="purple"
          />
          {nutrition.fiber !== undefined && nutrition.fiber !== null && (
            <NutritionBar
              label="Fiber"
              value={nutrition.fiber}
              max={30}
              color="green"
            />
          )}
        </div>
      </CardContent>
    </Card>
  );
}
