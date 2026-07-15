'use client';

import type { PlaceCategory } from '@/types';
import { Utensils, ShoppingBag, Wrench, LayoutGrid } from 'lucide-react';
import type { LucideProps } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'; // Para usar dentro de DropdownMenu

interface CategoryFilterProps {
  selectedCategory: PlaceCategory | 'all';
  onSelectCategory: (category: PlaceCategory | 'all') => void;
  className?: string;
  layout?: 'horizontal' | 'vertical'; // 'vertical' a menudo se usará dentro de Dropdowns/Sheets
  buttonClassName?: string; // Para estilizar los botones desde el padre
}

interface CategoryItem {
  value: PlaceCategory | 'all';
  label: string;
  icon: React.ComponentType<LucideProps>;
}

const categories: CategoryItem[] = [
  { value: 'all', label: 'Todo', icon: LayoutGrid },
  { value: 'eat', label: 'Restaurantes', icon: Utensils },
  { value: 'shop', label: 'Tiendas', icon: ShoppingBag },
  { value: 'services', label: 'Servicios', icon: Wrench },
];

export function CategoryFilter({
  selectedCategory,
  onSelectCategory,
  className,
  layout = 'horizontal',
  buttonClassName,
}: CategoryFilterProps) {
  return (
    <TooltipProvider>
      <div
        className={cn(
          "flex",
          layout === 'horizontal'
            ? "flex-wrap items-center justify-start gap-2 md:gap-3"
            : "flex-col space-y-1",
          className
        )}
        role="radiogroup"
        aria-label="Filtrar por categoría"
      >
        {categories.map((category) => {
          const IconComponent = category.icon;
          const isActive = selectedCategory === category.value;

          const commonButtonClasses = cn(
            "flex items-center rounded-md shadow-sm transition-all duration-200 ease-in-out",
            layout === 'horizontal'
              ? "justify-center px-3 py-2 text-sm md:px-4 md:py-2.5"
              : "justify-start w-full px-3 py-2.5 text-sm",
            isActive
              ? "bg-primary text-primary-foreground hover:bg-primary/90"
              : "bg-card text-card-foreground border border-border hover:bg-muted hover:border-primary/50",
            isActive && layout === 'horizontal'
              ? "ring-2 ring-primary-foreground ring-offset-2 ring-offset-primary"
              : "",
            buttonClassName
          );
          
          const buttonContent = (
            <>
              <IconComponent
                className={cn(
                  "w-4 h-4 mr-2 shrink-0",
                )}
              />
              <span className="font-medium">
                {category.label}
              </span>
            </>
          );

          if (layout === 'vertical') {
            return (
                <DropdownMenuItem
                    key={category.value}
                    onClick={() => onSelectCategory(category.value)}
                    className={cn(
                        "cursor-pointer p-0",
                         isActive ? "bg-accent text-accent-foreground" : ""
                    )}
                    aria-selected={isActive}
                    asChild
                >
                    <Button
                        variant="ghost"
                        className={cn(commonButtonClasses, "w-full h-auto justify-start border-none shadow-none", isActive ? "!bg-primary/10 !text-primary" : "")}
                        role="radio"
                        aria-checked={isActive}
                        aria-label={category.label}
                    >
                        {buttonContent}
                    </Button>
                </DropdownMenuItem>
            );
          }

          const buttonElement = (
             <Button
              variant={isActive ? "default" : "outline"}
              onClick={() => onSelectCategory(category.value)}
              className={commonButtonClasses}
              role="radio"
              aria-checked={isActive}
              aria-label={category.label}
            >
              {buttonContent}
            </Button>
          );


          if (layout === 'horizontal') {
            return (
              <Tooltip key={category.value} delayDuration={300}>
                <TooltipTrigger asChild>{buttonElement}</TooltipTrigger>
                <TooltipContent side="bottom">
                  <p>{category.label}</p>
                </TooltipContent>
              </Tooltip>
            );
          } else {
            return <div key={category.value}>{buttonElement}</div>;
          }
        })}
      </div>
    </TooltipProvider>
  );
}
