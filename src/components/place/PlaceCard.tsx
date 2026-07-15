
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Star, MapPin } from 'lucide-react';
import type { Place, PlaceCategory } from '@/types';
import { CategoryIcon } from '@/components/icons/CategoryIcons';

interface PlaceCardProps {
  place: Place;
}

const categoryDisplayNames: Record<PlaceCategory, string> = {
  'eat': 'Restaurante',
  'shop': 'Tienda',
  'services': 'Servicio',
  'visit': 'Sitio Turístico',
  'go-out': 'Vida Nocturna',
};

export function PlaceCard({ place }: PlaceCardProps) {
  const randomImageQuery = Math.random(); // To get a different image from picsum for each card instance
  return (
    <Card className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col h-full group">
      <CardHeader className="p-0 relative">
        <Link href={`/places/${place.id}`} aria-label={`Ver detalles de ${place.name}`}>
          <div className="aspect-[4/3] overflow-hidden">
            <Image
              src={`${place.images[0]}?random=${randomImageQuery}`}
              alt={place.name}
              width={400}
              height={300}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              data-ai-hint={`${place.category} ${place.name.split(" ")[0]}`}
            />
          </div>
        </Link>
        {place.isFeatured && (
          <Badge variant="destructive" className="absolute top-2 right-2 bg-red-600 text-white">Destacado</Badge>
        )}
      </CardHeader>
      <CardContent className="p-4 flex-grow flex flex-col">
        <div className="flex items-center justify-between mb-2">
          <Badge variant="secondary" className="capitalize flex items-center text-xs">
            <CategoryIcon category={place.category} className="w-3.5 h-3.5 mr-1.5" />
            {categoryDisplayNames[place.category]}
          </Badge>
          {place.averageRating && (
            <div className="flex items-center text-sm text-muted-foreground">
              <Star className="w-4 h-4 mr-1 text-yellow-500 fill-yellow-500" />
              <span className="font-semibold">{place.averageRating.toFixed(1)}</span>
              <span className="ml-1 text-xs">({place.reviews?.length || 0})</span>
            </div>
          )}
        </div>
        <CardTitle className="text-lg mb-1 group-hover:text-primary transition-colors flex-grow">
          <Link href={`/places/${place.id}`}>{place.name}</Link>
        </CardTitle>
        <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{place.description}</p>
        <div className="flex items-center text-xs text-muted-foreground pt-2 border-t mt-auto">
          <MapPin className="w-3.5 h-3.5 mr-1.5 shrink-0" />
          <span className="truncate">{place.address.split(',')[1]?.trim() || place.address.split(',')[0]?.trim()}</span>
        </div>
      </CardContent>
       <CardFooter className="p-4 pt-0">
         <Button asChild variant="outline" size="sm" className="w-full">
            <Link href={`/places/${place.id}`}>
              Ver Detalles
            </Link>
          </Button>
       </CardFooter>
    </Card>
  );
}

      
