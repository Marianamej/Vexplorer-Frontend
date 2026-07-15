
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CalendarDays, MapPin, Ticket, DollarSign } from 'lucide-react';
import type { Event, EventCategory } from '@/types';
import { EventCategoryIcon } from '@/components/icons/EventCategoryIcons';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

interface EventCardProps {
  event: Event;
}

const eventCategoryDisplayNames: Record<EventCategory, string> = {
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

export function EventCard({ event }: EventCardProps) {
  const randomImageQuery = Math.random();

  let displayDate, displayMonth, displayDay;
  try {
    const eventDate = new Date(event.date);
    displayDate = format(eventDate, "d 'de' MMMM, yyyy", { locale: es });
    displayMonth = format(eventDate, "MMM", { locale: es });
    displayDay = format(eventDate, "d", { locale: es });
  } catch (error) {
    console.warn(`Formato de fecha inválido para el evento ${event.id}: ${event.date}`);
    displayDate = "Fecha no disponible";
    displayMonth = "N/A";
    displayDay = "N/A";
  }

  return (
    <Card className="overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col h-full group border-none">
      <div className="relative">
        <Link href={`/events/${event.id}`} aria-label={`Ver detalles de ${event.name}`}>
          <div className="aspect-[16/9] overflow-hidden">
            <Image
              src={`${event.images[0]}?random=${randomImageQuery}`}
              alt={event.name}
              width={400}
              height={225}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              data-ai-hint={`${event.category} event`}
            />
             <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors"></div>
          </div>
        </Link>
        {event.isFeatured && (
          <Badge variant="destructive" className="absolute top-3 right-3 bg-accent text-accent-foreground shadow-md">Destacado</Badge>
        )}
         <div className="absolute top-3 left-3 text-center bg-background/90 rounded-md p-1.5 px-2.5 shadow-md leading-none">
            <p className="text-xs font-bold uppercase text-red-500">{displayMonth}</p>
            <p className="text-xl font-extrabold text-foreground">{displayDay}</p>
        </div>
      </div>
      <CardContent className="p-4 flex-grow flex flex-col">
        <div className="flex items-center mb-1.5">
             <Badge variant="secondary" className="capitalize flex items-center text-xs">
                <EventCategoryIcon category={event.category} className="w-3.5 h-3.5 mr-1.5" />
                {eventCategoryDisplayNames[event.category]}
            </Badge>
        </div>
        <CardTitle className="text-lg mb-2 group-hover:text-primary transition-colors leading-tight flex-grow">
           <Link href={`/events/${event.id}`}>{event.name}</Link>
        </CardTitle>
        
        <div className="space-y-1.5 text-sm text-muted-foreground mt-2">
          <div className="flex items-center">
            <MapPin className="w-4 h-4 mr-2 text-primary" />
            <span className="truncate">{event.location}</span>
          </div>
           {event.price && (
            <div className="flex items-center font-semibold">
              <DollarSign className="w-4 h-4 mr-2 text-primary" />
              <span>{event.price}</span>
            </div>
          )}
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button asChild variant="default" size="sm" className="w-full">
            <Link href={`/events/${event.id}`}>
              Ver Detalles del Evento
            </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
