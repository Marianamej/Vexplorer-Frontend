
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CalendarDays, MapPin, Tag, Ticket, Users, DollarSign } from 'lucide-react';
import type { Plan, PlanCategory } from '@/types';
import { PlanCategoryIcon } from '@/components/icons/PlanCategoryIcons'; // Asumiendo que crearás esto
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

interface PlanCardProps {
  plan: Plan;
}

const planCategoryDisplayNames: Record<PlanCategory, string> = {
  music: 'Música',
  sports: 'Deportes',
  culture: 'Cultura',
  family: 'Familiar',
  food: 'Gastronomía',
  workshop: 'Taller',
  conference: 'Conferencia',
  nature: 'Naturaleza',
  other: 'Otro',
};

export function PlanCard({ plan }: PlanCardProps) {
  const randomImageQuery = Math.random();

  let displayDate;
  try {
    displayDate = format(new Date(plan.date), "d 'de' MMMM, yyyy", { locale: es });
  } catch (error) {
    console.warn(`Formato de fecha inválido para el plan ${plan.id}: ${plan.date}`);
    displayDate = "Fecha no disponible";
  }

  return (
    <Card className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col h-full group">
      <CardHeader className="p-0 relative">
        {/* Marcador de posición para el enlace a la página de detalles del plan si es necesario en el futuro */}
        {/* <Link href={`/plans/${plan.id}`} aria-label={`Ver detalles de ${plan.name}`}> */}
          <div className="aspect-[16/10] overflow-hidden">
            <Image
              src={`${plan.images[0]}?random=${randomImageQuery}`}
              alt={plan.name}
              width={400}
              height={250}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              data-ai-hint={`${plan.category} event`}
            />
          </div>
        {/* </Link> */}
        {plan.isFeatured && (
          <Badge variant="destructive" className="absolute top-3 right-3 bg-accent text-accent-foreground shadow-md">Destacado</Badge>
        )}
         <Badge variant="secondary" className="absolute top-3 left-3 capitalize flex items-center bg-background/80 text-foreground shadow-md">
            <PlanCategoryIcon category={plan.category} className="w-3.5 h-3.5 mr-1.5" />
            {planCategoryDisplayNames[plan.category]}
          </Badge>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <CardTitle className="text-lg mb-2 hover:text-primary transition-colors leading-tight">
          {/* <Link href={`/plans/${plan.id}`}>{plan.name}</Link> */}
          {plan.name}
        </CardTitle>
        <p className="text-sm text-muted-foreground line-clamp-3 mb-3">{plan.description}</p>
        
        <div className="space-y-1.5 text-xs text-muted-foreground">
          <div className="flex items-center">
            <CalendarDays className="w-3.5 h-3.5 mr-2 text-primary" />
            <span>{displayDate}{plan.time ? ` - ${plan.time}` : ''}</span>
          </div>
          <div className="flex items-center">
            <MapPin className="w-3.5 h-3.5 mr-2 text-primary" />
            <span>{plan.location}</span>
          </div>
           {plan.price && (
            <div className="flex items-center">
              <DollarSign className="w-3.5 h-3.5 mr-2 text-primary" />
              <span>{plan.price}</span>
            </div>
          )}
          {plan.organizer && (
            <div className="flex items-center">
              <Users className="w-3.5 h-3.5 mr-2 text-primary" />
              <span>Organiza: {plan.organizer}</span>
            </div>
          )}
        </div>
      </CardContent>
      <CardFooter className="p-4 border-t">
        {plan.website ? (
           <Button asChild variant="default" size="sm" className="w-full">
            <Link href={plan.website} target="_blank" rel="noopener noreferrer">
              Más Información / Tickets <Ticket className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        ) : (
           <Button variant="outline" size="sm" className="w-full" disabled>
              Más Detalles Próximamente
            </Button>
        )}
      </CardFooter>
    </Card>
  );
}

