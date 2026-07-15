
import { Music, Swords, Palette, Users, Pizza, ClipboardList, Presentation, Trees, MoreHorizontal, HelpCircle } from 'lucide-react';
import type { PlanCategory } from '@/types';
import type { LucideProps } from 'lucide-react';

interface PlanCategoryIconProps extends LucideProps {
  category: PlanCategory | string;
}

export function PlanCategoryIcon({ category, ...props }: PlanCategoryIconProps) {
  switch (category) {
    case 'music':
      return <Music {...props} />;
    case 'sports':
      return <Swords {...props} />;
    case 'culture':
      return <Palette {...props} />;
    case 'family':
      return <Users {...props} />;
    case 'food':
      return <Pizza {...props} />;
    case 'workshop':
      return <ClipboardList {...props} />;
    case 'conference':
      return <Presentation {...props} />;
    case 'nature':
        return <Trees {...props} />;
    case 'other':
        return <MoreHorizontal {...props} />;
    default:
      return <HelpCircle {...props} />;
  }
}
