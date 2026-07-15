
'use client';

import type { EventCategory } from '@/types';
import { Music, Swords, Palette, Users, Pizza, ClipboardList, Presentation, Trees, MoreHorizontal } from 'lucide-react';
import type { LucideProps } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

interface EventCategoryFilterProps {
  selectedCategory: EventCategory | 'all';
  onSelectCategory: (category: EventCategory | 'all') => void;
  className?: string;
}

interface CategoryItem {
  value: EventCategory | 'all';
  label: string;
  icon: React.ComponentType<LucideProps>;
}

const categories: CategoryItem[] = [
  { value: 'all', label: 'Todos', icon: MoreHorizontal },
  { value: 'music', label: 'Música', icon: Music },
  { value: 'sports', label: 'Deportes', icon: Swords },
  { value: 'culture', label: 'Cultura', icon: Palette },
  { value: 'family', label: 'Familiar', icon: Users },
  { value: 'food', label: 'Comida', icon: Pizza },
  { value: 'workshop', label: 'Talleres', icon: ClipboardList },
  { value: 'conference', label: 'Charlas', icon: Presentation },
  { value: 'nature', label: 'Naturaleza', icon: Trees },
  { value: 'other', label: 'Otros', icon: MoreHorizontal },
];

export function EventCategoryFilter({ selectedCategory, onSelectCategory, className }: EventCategoryFilterProps) {
  return (
    <TooltipProvider>
      <div
        className={cn(
          "flex gap-2 overflow-x-auto py-1",
          className
        )}
        role="radiogroup"
        aria-label="Filtrar por categoría de evento"
      >
        {categories.map((category) => {
          const IconComponent = category.icon;
          const isActive = selectedCategory === category.value;
          return (
            <Tooltip key={category.value} delayDuration={200}>
              <TooltipTrigger asChild>
                <Button
                  variant={isActive ? "default" : "outline"}
                  size="sm"
                  onClick={() => onSelectCategory(category.value)}
                  className={cn(
                    "flex items-center justify-center h-auto px-3 py-1.5 transition-all duration-200 ease-in-out focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 whitespace-nowrap",
                    isActive
                      ? "bg-primary text-primary-foreground shadow-md"
                      : "bg-card text-card-foreground hover:bg-muted/70 hover:border-primary/40"
                  )}
                  role="radio"
                  aria-checked={isActive}
                  aria-label={category.label}
                >
                  <IconComponent
                    className={cn(
                      "w-4 h-4 mr-1.5 shrink-0",
                      isActive ? "text-primary-foreground" : "text-primary"
                    )}
                  />
                  <span
                    className={cn(
                      "font-medium text-xs",
                      isActive ? "text-primary-foreground" : "text-card-foreground"
                    )}
                  >
                    {category.label}
                  </span>
                </Button>
              </TooltipTrigger>
              <TooltipContent side="bottom">
                <p>{category.label}</p>
              </TooltipContent>
            </Tooltip>
          );
        })}
      </div>
    </TooltipProvider>
  );
}
