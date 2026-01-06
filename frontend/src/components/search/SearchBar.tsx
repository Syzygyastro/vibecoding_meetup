import { Search, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function SearchBar({ value, onChange, placeholder = "Search recipes..." }: SearchBarProps) {
  return (
    <div className="relative group w-full">
      {/* Glow effect on focus */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-magenta rounded-lg opacity-0 group-focus-within:opacity-50 blur transition-opacity duration-300" />

      <div className="relative flex items-center">
        {/* Search Icon */}
        <div className="absolute left-3 sm:left-4 pointer-events-none">
          <Search className="w-4 h-4 sm:w-5 sm:h-5 text-cyber-light group-focus-within:text-neon-cyan transition-colors" />
        </div>

        {/* Input */}
        <Input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={cn(
            "w-full pl-10 sm:pl-12 pr-10 py-2.5 sm:py-3 h-auto",
            "bg-cyber-darker border-cyber-grid rounded-lg",
            "font-share-tech text-sm sm:text-base text-white placeholder:text-cyber-light",
            "focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan/50",
            "transition-all duration-300"
          )}
        />

        {/* Clear Button */}
        {value && (
          <Button
            onClick={() => onChange('')}
            variant="ghost"
            size="icon"
            className="absolute right-2 h-7 w-7 text-cyber-light hover:text-neon-magenta hover:bg-transparent"
          >
            <X className="w-4 h-4" />
          </Button>
        )}
      </div>

      {/* Scanline effect */}
      <div className="absolute inset-0 pointer-events-none rounded-lg overflow-hidden opacity-0 group-focus-within:opacity-30">
        <div className="w-full h-full bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(0,240,255,0.05)_2px,rgba(0,240,255,0.05)_4px)]" />
      </div>
    </div>
  );
}
