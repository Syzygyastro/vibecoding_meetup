import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import type { Category, CategoryInfo } from '@/types';

interface CategoryFilterProps {
  categories: CategoryInfo[];
  selected: Category[];
  onChange: (categories: Category[]) => void;
}

const colorClasses: Record<string, { active: string; inactive: string }> = {
  cyan: {
    active: 'bg-neon-cyan/20 border-neon-cyan text-neon-cyan shadow-[0_0_10px_rgba(0,240,255,0.3)]',
    inactive: 'border-cyber-grid text-cyber-light hover:border-neon-cyan/50 hover:text-neon-cyan/70 hover:bg-neon-cyan/5',
  },
  magenta: {
    active: 'bg-neon-magenta/20 border-neon-magenta text-neon-magenta shadow-[0_0_10px_rgba(255,0,170,0.3)]',
    inactive: 'border-cyber-grid text-cyber-light hover:border-neon-magenta/50 hover:text-neon-magenta/70 hover:bg-neon-magenta/5',
  },
  purple: {
    active: 'bg-neon-purple/20 border-neon-purple text-neon-purple shadow-[0_0_10px_rgba(157,0,255,0.3)]',
    inactive: 'border-cyber-grid text-cyber-light hover:border-neon-purple/50 hover:text-neon-purple/70 hover:bg-neon-purple/5',
  },
  yellow: {
    active: 'bg-neon-yellow/20 border-neon-yellow text-neon-yellow shadow-[0_0_10px_rgba(240,255,0,0.3)]',
    inactive: 'border-cyber-grid text-cyber-light hover:border-neon-yellow/50 hover:text-neon-yellow/70 hover:bg-neon-yellow/5',
  },
  green: {
    active: 'bg-neon-green/20 border-neon-green text-neon-green shadow-[0_0_10px_rgba(0,255,157,0.3)]',
    inactive: 'border-cyber-grid text-cyber-light hover:border-neon-green/50 hover:text-neon-green/70 hover:bg-neon-green/5',
  },
};

export function CategoryFilter({ categories, selected, onChange }: CategoryFilterProps) {
  const handleToggle = (categoryId: Category) => {
    if (selected.includes(categoryId)) {
      onChange(selected.filter((c) => c !== categoryId));
    } else {
      onChange([...selected, categoryId]);
    }
  };

  const clearAll = () => onChange([]);

  return (
    <div className="space-y-2 sm:space-y-3">
      <div className="flex items-center justify-between">
        <span className="font-orbitron text-[10px] sm:text-xs tracking-wider text-cyber-light uppercase">
          Filter by Category
        </span>
        {selected.length > 0 && (
          <Button
            onClick={clearAll}
            variant="ghost"
            size="sm"
            className="h-6 px-2 text-[10px] sm:text-xs text-neon-magenta hover:text-neon-magenta/70 hover:bg-neon-magenta/10"
          >
            Clear all
          </Button>
        )}
      </div>

      <div className="flex flex-wrap gap-1.5 sm:gap-2">
        {categories.map((category) => {
          const isActive = selected.includes(category.id);
          const colors = colorClasses[category.color] || colorClasses.cyan;

          return (
            <Button
              key={category.id}
              onClick={() => handleToggle(category.id)}
              variant="outline"
              size="sm"
              className={cn(
                "h-7 sm:h-8 px-2 sm:px-3 rounded-full",
                "font-orbitron text-[10px] sm:text-xs tracking-wider uppercase",
                "transition-all duration-300 bg-transparent",
                isActive ? colors.active : colors.inactive
              )}
            >
              {category.name}
            </Button>
          );
        })}
      </div>
    </div>
  );
}
