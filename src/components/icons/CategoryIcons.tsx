import { Utensils, Landmark, Beer, ShoppingBag, HelpCircle, Wrench } from 'lucide-react';
import type { PlaceCategory } from '@/types';
import type { LucideProps } from 'lucide-react';

interface CategoryIconProps extends LucideProps {
  category: PlaceCategory | string;
}

export function CategoryIcon({ category, ...props }: CategoryIconProps) {
  switch (category) {
    case 'eat':
      return <Utensils {...props} />;
    case 'visit':
      return <Landmark {...props} />;
    case 'go-out':
      return <Beer {...props} />;
    case 'shop':
      return <ShoppingBag {...props} />;
    case 'services':
      return <Wrench {...props} />;
    default:
      return <HelpCircle {...props} />;
  }
}
