import { cn } from '@/lib/utils';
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
        <span className="font-orbitron text-xs tracking-wider text-cyber-light uppercase">
          {label}
        </span>
        <span className={cn('font-share-tech text-sm', styles.text)}>
          {value}{unit}
        </span>
      </div>
      <div className="h-2 bg-cyber-grid rounded-full overflow-hidden">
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
    <div className={cn('cyber-card p-6 rounded-lg', className)}>
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="relative">
          <div className="w-10 h-10 rounded border border-neon-cyan flex items-center justify-center">
            <span className="font-orbitron text-neon-cyan text-lg">N</span>
          </div>
          <div className="absolute -top-1 -right-1 w-2 h-2 bg-neon-cyan rounded-full animate-pulse" />
        </div>
        <div>
          <h3 className="font-orbitron text-white tracking-wider">NUTRITION HUD</h3>
          <p className="text-xs text-cyber-light font-share-tech">Per Serving Analysis</p>
        </div>
      </div>

      {/* Calories - Featured */}
      <div className="mb-6 p-4 bg-cyber-darker rounded-lg border border-cyber-grid">
        <div className="flex items-center justify-between">
          <span className="font-orbitron text-sm text-cyber-light">CALORIES</span>
          <div className="flex items-baseline gap-1">
            <span className="font-orbitron text-3xl text-neon-yellow">
              {nutrition.calories}
            </span>
            <span className="text-cyber-light text-sm">kcal</span>
          </div>
        </div>
      </div>

      {/* Macro Bars */}
      <div className="space-y-4">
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
        {nutrition.fiber !== undefined && (
          <NutritionBar
            label="Fiber"
            value={nutrition.fiber}
            max={30}
            color="green"
          />
        )}
      </div>

      {/* Corner accents */}
      <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-neon-cyan" />
      <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-neon-cyan" />
      <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-neon-cyan" />
      <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-neon-cyan" />
    </div>
  );
}

