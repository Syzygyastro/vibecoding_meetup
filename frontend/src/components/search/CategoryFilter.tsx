import { cn } from '@/lib/utils';
import type { Category, CategoryInfo } from '@/types';

interface CategoryFilterProps {
  categories: CategoryInfo[];
  selected: Category[];
  onChange: (categories: Category[]) => void;
}

const colorClasses: Record<string, { active: string; inactive: string }> = {
  cyan: {
    active: 'bg-neon-cyan/20 border-neon-cyan text-neon-cyan shadow-[0_0_10px_rgba(0,240,255,0.3)]',
    inactive: 'border-cyber-grid text-cyber-light hover:border-neon-cyan/50 hover:text-neon-cyan/70',
  },
  magenta: {
    active: 'bg-neon-magenta/20 border-neon-magenta text-neon-magenta shadow-[0_0_10px_rgba(255,0,170,0.3)]',
    inactive: 'border-cyber-grid text-cyber-light hover:border-neon-magenta/50 hover:text-neon-magenta/70',
  },
  purple: {
    active: 'bg-neon-purple/20 border-neon-purple text-neon-purple shadow-[0_0_10px_rgba(157,0,255,0.3)]',
    inactive: 'border-cyber-grid text-cyber-light hover:border-neon-purple/50 hover:text-neon-purple/70',
  },
  yellow: {
    active: 'bg-neon-yellow/20 border-neon-yellow text-neon-yellow shadow-[0_0_10px_rgba(240,255,0,0.3)]',
    inactive: 'border-cyber-grid text-cyber-light hover:border-neon-yellow/50 hover:text-neon-yellow/70',
  },
  green: {
    active: 'bg-neon-green/20 border-neon-green text-neon-green shadow-[0_0_10px_rgba(0,255,157,0.3)]',
    inactive: 'border-cyber-grid text-cyber-light hover:border-neon-green/50 hover:text-neon-green/70',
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
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="font-orbitron text-xs tracking-wider text-cyber-light uppercase">
          Filter by Category
        </span>
        {selected.length > 0 && (
          <button
            onClick={clearAll}
            className="text-xs text-neon-magenta hover:text-neon-magenta/70 font-share-tech transition-colors"
          >
            Clear all
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        {categories.map((category) => {
          const isActive = selected.includes(category.id);
          const colors = colorClasses[category.color] || colorClasses.cyan;

          return (
            <button
              key={category.id}
              onClick={() => handleToggle(category.id)}
              className={cn(
                "px-3 py-1.5 border rounded-full",
                "font-orbitron text-xs tracking-wider uppercase",
                "transition-all duration-300",
                isActive ? colors.active : colors.inactive
              )}
            >
              {category.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}

