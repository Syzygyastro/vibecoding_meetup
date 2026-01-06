import { Search, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function SearchBar({ value, onChange, placeholder = "Search recipes..." }: SearchBarProps) {
  return (
    <div className="relative group">
      {/* Glow effect on focus */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-magenta rounded-lg opacity-0 group-focus-within:opacity-50 blur transition-opacity duration-300" />
      
      <div className="relative flex items-center">
        {/* Search Icon */}
        <div className="absolute left-4 pointer-events-none">
          <Search className="w-5 h-5 text-cyber-light group-focus-within:text-neon-cyan transition-colors" />
        </div>

        {/* Input */}
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={cn(
            "w-full pl-12 pr-10 py-3",
            "bg-cyber-darker border border-cyber-grid rounded-lg",
            "font-share-tech text-white placeholder:text-cyber-light",
            "focus:outline-none focus:border-neon-cyan",
            "transition-all duration-300"
          )}
        />

        {/* Clear Button */}
        {value && (
          <button
            onClick={() => onChange('')}
            className="absolute right-4 p-1 text-cyber-light hover:text-neon-magenta transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Scanline effect */}
      <div className="absolute inset-0 pointer-events-none rounded-lg overflow-hidden opacity-0 group-focus-within:opacity-30">
        <div className="w-full h-full bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(0,240,255,0.05)_2px,rgba(0,240,255,0.05)_4px)]" />
      </div>
    </div>
  );
}

