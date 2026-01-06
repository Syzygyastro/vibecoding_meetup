import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Heart, Calendar, Utensils, Menu } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';

const navItems = [
  { path: '/', label: 'RECIPES', icon: Home },
  { path: '/favorites', label: 'FAVORITES', icon: Heart },
  { path: '/meal-plan', label: 'MEAL PLAN', icon: Calendar },
];

export function NavBar() {
  const location = useLocation();
  const [open, setOpen] = useState(false);

  const NavLinks = ({ mobile = false }: { mobile?: boolean }) => (
    <>
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        const Icon = item.icon;

        return (
          <Link
            key={item.path}
            to={item.path}
            onClick={() => mobile && setOpen(false)}
            className={cn(
              "relative px-4 py-2 font-orbitron text-sm tracking-wider transition-all duration-300",
              "hover:text-neon-cyan group",
              mobile ? "flex items-center gap-3 w-full" : "",
              isActive ? "text-neon-cyan" : "text-cyber-light"
            )}
          >
            {/* Background glow on active/hover */}
            <div
              className={cn(
                "absolute inset-0 transition-opacity duration-300",
                isActive
                  ? "opacity-100 bg-neon-cyan/10"
                  : "opacity-0 group-hover:opacity-100 bg-neon-cyan/5"
              )}
            />

            {/* Corner accents */}
            <div className={cn(
              "absolute top-0 left-0 w-2 h-2 border-t border-l transition-all duration-300",
              isActive ? "border-neon-cyan" : "border-transparent group-hover:border-neon-cyan/50"
            )} />
            <div className={cn(
              "absolute bottom-0 right-0 w-2 h-2 border-b border-r transition-all duration-300",
              isActive ? "border-neon-cyan" : "border-transparent group-hover:border-neon-cyan/50"
            )} />

            {/* Content */}
            <div className="relative flex items-center gap-2">
              <Icon className="w-4 h-4" />
              <span className={mobile ? "" : "hidden sm:inline"}>{item.label}</span>
            </div>

            {/* Bottom line indicator - desktop only */}
            {!mobile && (
              <div
                className={cn(
                  "absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-neon-cyan transition-all duration-300",
                  isActive ? "w-full" : "w-0 group-hover:w-1/2"
                )}
              />
            )}
          </Link>
        );
      })}
    </>
  );

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-cyber-darker/95 backdrop-blur-sm border-b border-cyber-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 sm:gap-3 group">
            <div className="relative">
              <Utensils className="w-6 h-6 sm:w-8 sm:h-8 text-neon-cyan transition-all group-hover:text-neon-magenta" />
              <div className="absolute inset-0 blur-sm bg-neon-cyan/30 group-hover:bg-neon-magenta/30 transition-all" />
            </div>
            <div className="flex flex-col">
              <span className="font-orbitron text-sm sm:text-lg font-bold tracking-wider glitch-text text-white">
                CYBER<span className="text-neon-cyan">FOOD</span>
              </span>
              <span className="text-[8px] sm:text-[10px] tracking-[0.2em] sm:tracking-[0.3em] text-cyber-light font-share-tech hidden xs:block">
                HEALTH.RECIPES.2077
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            <NavLinks />
          </div>

          {/* Mobile Menu Button */}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button
                variant="ghost"
                size="icon"
                className="text-cyber-light hover:text-neon-cyan hover:bg-neon-cyan/10"
              >
                <Menu className="w-5 h-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-64 bg-cyber-darker border-l border-cyber-grid"
            >
              <SheetHeader>
                <SheetTitle className="font-orbitron text-neon-cyan text-left">
                  NAVIGATION
                </SheetTitle>
              </SheetHeader>
              <div className="flex flex-col gap-2 mt-6">
                <NavLinks mobile />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* Scanline effect */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="w-full h-full bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(0,240,255,0.03)_2px,rgba(0,240,255,0.03)_4px)]" />
      </div>
    </nav>
  );
}
