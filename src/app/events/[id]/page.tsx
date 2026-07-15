
'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, CalendarDays, Clock, Ticket, Users, Globe, ArrowLeft, Tag } from 'lucide-react';
import { getEventById } from '@/services/events';
import type { Event, EventCategory } from '@/types';
import { Skeleton } from '@/components/ui/skeleton';
import { EventCategoryIcon } from '@/components/icons/EventCategoryIcons';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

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

export default function EventDetailPage({ params }: { params: { id: string } }) {
  const [event, setEvent] = useState<Event | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const eventId = params.id;

  useEffect(() => {
    if (eventId) {
      setIsLoading(true);
      getEventById(eventId as string)
        .then(data => {
          setEvent(data || null);
        })
        .catch(err => console.error("Falló la carga de detalles del evento", err))
        .finally(() => setIsLoading(false));
    }
  }, [eventId]);

  if (isLoading) {
    return (
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow container mx-auto max-w-7xl py-8 px-4">
          <Skeleton className="h-96 w-full mb-8 rounded-lg" />
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-6">
              <Skeleton className="h-10 w-3/4" />
              <Skeleton className="h-5 w-1/4" />
              <Skeleton className="h-20 w-full" />
            </div>
            <div className="space-y-6">
              <Skeleton className="h-60 w-full" />
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!event) {
    return (
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow container mx-auto max-w-7xl py-8 text-center px-4">
          <h1 className="text-3xl font-bold mb-4">Evento no encontrado</h1>
          <p className="text-muted-foreground">Lo sentimos, no pudimos encontrar los detalles para este evento.</p>
          <Button asChild className="mt-6">
            <a href="/events">Volver a eventos</a>
          </Button>
        </main>
        <Footer />
      </div>
    );
  }
  
  let displayDate;
  try {
    displayDate = format(new Date(event.date), "EEEE, d 'de' MMMM 'de' yyyy", { locale: es });
  } catch {
    displayDate = "Fecha no disponible";
  }

  return (
    <div className="flex flex-col min-h-screen bg-muted/20">
      <Header />
      <main className="flex-grow">
        {/* Galería de Imágenes */}
        <div className="relative h-[300px] md:h-[500px] bg-gradient-to-t from-black/50 to-transparent">
          <Image
            src={`${event.images[0]}?random=${Math.random()}`}
            alt={event.name}
            fill
            style={{objectFit: 'cover'}}
            priority
            data-ai-hint={`${event.category} event`}
          />
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="container mx-auto max-w-7xl relative z-10 flex flex-col justify-end h-full pb-8 md:pb-12 px-4">
            <Badge variant="secondary" className="capitalize w-fit mb-2 bg-background/80 text-foreground">
              <EventCategoryIcon category={event.category} className="w-4 h-4 mr-2" />
              {eventCategoryDisplayNames[event.category]}
            </Badge>
            <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-2 shadow-md">{event.name}</h1>
            <div className="flex items-center space-x-4 text-lg text-white/90">
              <div className="flex items-center">
                  <CalendarDays className="w-5 h-5 mr-2 text-accent" />
                  <span className="text-base md:text-lg font-medium">{displayDate}</span>
              </div>
              <div className="flex items-center">
                  <Clock className="w-5 h-5 mr-2 text-accent" />
                  <span className="text-base md:text-lg font-medium">{event.time}</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="container mx-auto max-w-7xl py-8 md:py-12 px-4">
          <div className="mb-6">
            <Button asChild variant="outline" size="sm">
                <Link href="/events">
                    <ArrowLeft className="mr-2 h-4 w-4"/>
                    Volver a Eventos
                </Link>
            </Button>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Contenido Principal */}
            <div className="md:col-span-2 space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">Acerca del Evento</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground/80 leading-relaxed">{event.description}</p>
                   {event.tags && event.tags.length > 0 && (
                    <div className="mt-6">
                      <h4 className="font-semibold mb-2">Etiquetas</h4>
                      <div className="flex flex-wrap gap-2">
                        {event.tags.map(tag => (
                          <Badge key={tag} variant="outline" className="capitalize"><Tag className="w-3 h-3 mr-1.5"/>{tag}</Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {event.images.length > 1 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-2xl">Galería</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                      {event.images.slice(0,6).map((img, index) => (
                        <div key={index} className="aspect-square relative rounded-lg overflow-hidden shadow-md hover:opacity-90 transition-opacity">
                           <Image src={`${img}?random=${Math.random() * index}`} alt={`${event.name} - imagen ${index + 1}`} fill style={{objectFit: 'cover'}} data-ai-hint="event gallery"/>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Barra lateral con Detalles */}
            <div className="space-y-6 md:sticky md:top-24 self-start">
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl flex items-center">
                    <Ticket className="mr-3 text-primary" />
                    Información y Entradas
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start">
                    <CalendarDays className="w-5 h-5 mr-3 mt-1 text-primary shrink-0" />
                    <div>
                      <h4 className="font-semibold">Fecha y Hora</h4>
                      <p className="text-sm text-foreground/80 capitalize">{displayDate}</p>
                      <p className="text-sm text-foreground/80">{event.time}</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <MapPin className="w-5 h-5 mr-3 mt-1 text-primary shrink-0" />
                    <div>
                      <h4 className="font-semibold">Ubicación</h4>
                      <p className="text-sm text-foreground/80">{event.location}</p>
                    </div>
                  </div>
                   <div className="flex items-start">
                    <Ticket className="w-5 h-5 mr-3 mt-1 text-primary shrink-0" />
                    <div>
                      <h4 className="font-semibold">Precio</h4>
                      <p className="text-sm text-foreground/80">{event.price || 'No especificado'}</p>
                    </div>
                  </div>
                  {event.organizer && (
                    <div className="flex items-start">
                      <Users className="w-5 h-5 mr-3 mt-1 text-primary shrink-0" />
                      <div>
                        <h4 className="font-semibold">Organizador</h4>
                        <p className="text-sm text-foreground/80">{event.organizer}</p>
                      </div>
                    </div>
                  )}
                </CardContent>
                {event.website && (
                  <CardFooter>
                    <Button asChild className="w-full">
                      <a href={event.website} target="_blank" rel="noopener noreferrer">
                        <Globe className="mr-2 h-4 w-4"/> Sitio Web del Evento
                      </a>
                    </Button>
                  </CardFooter>
                )}
              </Card>

              <Card>
                <CardHeader>
                    <CardTitle className="text-xl flex items-center">
                        <MapPin className="mr-3 text-primary"/>
                        Mapa de Ubicación
                    </CardTitle>
                </CardHeader>
                <CardContent>
                   <div className="aspect-video bg-muted rounded-lg overflow-hidden">
                    <iframe
                        src={`https://maps.google.com/maps?q=${event.locationCoords.lat},${event.locationCoords.lng}&hl=es&z=16&amp;output=embed`}
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen={false}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title={`Mapa de ${event.name}`}
                    ></iframe>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
