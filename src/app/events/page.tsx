'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { EventCard } from '@/components/event/EventCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, XCircle, DollarSignIcon, Filter, Calendar as CalendarIcon, List, CalendarDays } from 'lucide-react';
import { getEvents } from '@/services/events';
import type { Event, EventCategory } from '@/types';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent } from '@/components/ui/card';
import { EventCategoryFilter } from '@/components/event/EventCategoryFilter';
import { Calendar } from "@/components/ui/calendar";
import { format, isSameDay, startOfDay } from 'date-fns';
import { es } from 'date-fns/locale';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';


export default function EventsPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [filteredEvents, setFilteredEvents] = useState<Event[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Estados de los filtros
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<EventCategory | 'all'>('all');
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [selectedPrice, setSelectedPrice] = useState<string>('all'); // 'todos', 'gratis', 'pago'
  const [eventDays, setEventDays] = useState<Date[]>([]);


  useEffect(() => {
    async function loadEvents() {
      setIsLoading(true);
      try {
        const allEvents = await getEvents();
        setEvents(allEvents);
        setFilteredEvents(allEvents);
        const datesWithEvents = allEvents.map(event => startOfDay(new Date(event.date)));
        setEventDays(datesWithEvents);
      } catch (error) {
        console.error("Falló la carga de eventos:", error);
        // TODO: Añadir mensaje de error para el usuario
      }
      setIsLoading(false);
    }
    loadEvents();
  }, []);

  useEffect(() => {
    let tempEvents = events;

    // Filtro de categoría
    if (selectedCategory !== 'all') {
      tempEvents = tempEvents.filter(event => event.category === selectedCategory);
    }

    // Filtro de término de búsqueda
    if (searchTerm) {
      tempEvents = tempEvents.filter(event =>
        event.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (event.tags && event.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase())))
      );
    }

    // Filtro de fecha seleccionada en el calendario
    if (selectedDate) {
        tempEvents = tempEvents.filter(event => isSameDay(new Date(event.date), selectedDate));
    }
    
    // Filtro de precio
    if (selectedPrice !== 'all') {
        if (selectedPrice === 'free') {
            tempEvents = tempEvents.filter(event => event.price?.toLowerCase() === 'gratis' || event.price?.toLowerCase().includes('libre'));
        } else if (selectedPrice === 'paid') {
            tempEvents = tempEvents.filter(event => event.price?.toLowerCase() !== 'gratis' && !event.price?.toLowerCase().includes('libre'));
        }
    }

    setFilteredEvents(tempEvents);
  }, [searchTerm, selectedCategory, selectedDate, selectedPrice, events]);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
  };
  
  const handleDateSelect = (date: Date | undefined) => {
    if (date && selectedDate && isSameDay(date, selectedDate)) {
      setSelectedDate(undefined); // Deseleccionar si se hace clic en la misma fecha
    } else {
      setSelectedDate(date);
    }
  };

  const resetAllFilters = () => {
    setSearchTerm('');
    setSelectedCategory('all');
    setSelectedDate(undefined);
    setSelectedPrice('all');
  };
  
  const hasActiveFilters = searchTerm || selectedCategory !== 'all' || selectedDate || selectedPrice !== 'all';

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow">
        {/* Sección Hero */}
        <section className="relative py-16 md:py-24 bg-gradient-to-br from-secondary via-secondary/80 to-accent text-secondary-foreground">
          <div className="absolute inset-0 opacity-15">
             <Image 
                src="https://picsum.photos/seed/villavicencioEvents/1920/1080" 
                alt="Eventos en Villavicencio" 
                fill
                style={{objectFit: 'cover'}}
                quality={50}
                priority
                data-ai-hint="events concert"
              />
          </div>
          <div className="container mx-auto max-w-4xl relative z-10 text-center px-4">
            <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
              Eventos en Villavicencio
            </h1>
            <p className="text-lg md:text-xl mb-6 max-w-2xl mx-auto">
              Encuentra los mejores conciertos, festivales, talleres y actividades para disfrutar en la ciudad.
            </p>
             <div className="max-w-lg mx-auto">
              <div className="relative">
                <Input
                  type="text"
                  placeholder="Buscar por nombre, tipo de evento..."
                  className="w-full text-base px-5 py-3 rounded-full shadow-lg text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-primary"
                  value={searchTerm}
                  onChange={handleSearchChange}
                  aria-label="Buscar eventos"
                />
                <Button size="icon" className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full w-9 h-9 bg-primary hover:bg-primary/90 text-primary-foreground">
                  <Search className="h-4 w-4" />
                  <span className="sr-only">Buscar</span>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Sección de Filtros */}
        <section className="py-6 bg-muted/40 sticky top-[64px] z-40 border-b shadow-sm">
          <div className="container mx-auto max-w-7xl px-4">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
               <div className="flex items-center gap-2">
                 <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="w-full md:w-auto">
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {selectedDate ? format(selectedDate, "d 'de' MMM", {locale: es}) : "Fecha"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={selectedDate}
                        onSelect={handleDateSelect}
                        initialFocus
                        modifiers={{ event: eventDays }}
                        modifiersClassNames={{
                            event: 'day-with-event',
                        }}
                        disabled={(date) => date < startOfDay(new Date())}
                      />
                    </PopoverContent>
                  </Popover>

                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" className="w-full md:w-auto">
                        <Filter className="mr-2 h-4 w-4" /> 
                        Más Filtros
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-64 p-2">
                      <DropdownMenuLabel>Filtrar Por</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuGroup>
                       <div className="px-2 py-1.5">
                         <label htmlFor="price-filter-dropdown" className="text-sm font-medium text-muted-foreground flex items-center mb-1"><DollarSignIcon className="mr-2 h-4 w-4" />Precio</label>
                          <Select value={selectedPrice} onValueChange={setSelectedPrice}>
                            <SelectTrigger id="price-filter-dropdown" aria-label="Filtrar por precio">
                              <SelectValue placeholder="Precio" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="all">Cualquier precio</SelectItem>
                              <SelectItem value="free">Gratis</SelectItem>
                              <SelectItem value="paid">De pago</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </DropdownMenuGroup>
                      {hasActiveFilters && (
                        <>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            onClick={resetAllFilters}
                            className="text-destructive hover:!bg-destructive/10 hover:!text-destructive focus:!bg-destructive/10 focus:!text-destructive"
                          >
                            <XCircle className="mr-2 h-4 w-4" /> Limpiar filtros
                          </DropdownMenuItem>
                        </>
                      )}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>


              <div className="w-full md:w-auto md:flex-grow">
                <EventCategoryFilter
                    selectedCategory={selectedCategory}
                    onSelectCategory={setSelectedCategory}
                />
              </div>
            </div>
             {hasActiveFilters && (
                <div className="mt-3 text-sm text-muted-foreground">
                    Mostrando resultados filtrados. <Button variant="link" size="sm" className="p-0 h-auto text-primary hover:text-primary/80" onClick={resetAllFilters}>Limpiar todos</Button>
                </div>
            )}
          </div>
        </section>
        
        {/* Sección de Cuadrícula de Eventos */}
        <section className="py-10 md:py-12 bg-background">
          <div className="container mx-auto max-w-7xl px-4">
            <div className="mb-8">
                <h2 className="text-2xl md:text-3xl font-bold text-foreground flex items-center">
                    {selectedDate ? <><CalendarIcon className="mr-3 h-7 w-7 text-primary" /> Eventos para el {format(selectedDate, "d 'de' MMMM", {locale: es})}</> : <><List className="mr-3 h-7 w-7 text-primary" />Próximos Eventos</>}
                </h2>
                <p className="text-muted-foreground">{filteredEvents.length} {filteredEvents.length === 1 ? 'evento encontrado' : 'eventos encontrados'}.</p>
            </div>

            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                   <Card key={i} className="overflow-hidden shadow-lg flex flex-col">
                    <Skeleton className="h-48 w-full" />
                    <CardContent className="p-4 flex-grow space-y-2">
                      <Skeleton className="h-4 w-1/3" />
                      <Skeleton className="h-6 w-3/4" />
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-2/4" />
                    </CardContent>
                     <div className="p-4 border-t">
                       <Skeleton className="h-10 w-full" />
                    </div>
                  </Card>
                ))}
              </div>
            ) : filteredEvents.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredEvents.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            ) : (
              <Card className="col-span-full">
                <CardContent className="py-16 text-center">
                  <CalendarDays className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-2xl font-semibold mb-2">No se encontraron eventos</h3>
                  <p className="text-muted-foreground mb-6">
                    Intenta ajustar tus filtros o selecciona otra fecha.
                  </p>
                  <Button onClick={resetAllFilters}>
                    Limpiar todos los filtros
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </section>
      </main>
      <Footer />
       <style jsx global>{`
        .day-with-event:not(.rdp-day_outside) {
            position: relative;
        }
        .day-with-event:not(.rdp-day_outside)::after {
            content: '';
            position: absolute;
            bottom: 4px;
            left: 50%;
            transform: translateX(-50%);
            width: 5px;
            height: 5px;
            border-radius: 50%;
            background-color: hsl(var(--primary));
        }
        .rdp-day_selected .day-with-event:not(.rdp-day_outside)::after,
        .rdp-day_selected:hover .day-with-event:not(.rdp-day_outside)::after {
           background-color: hsl(var(--primary-foreground));
        }
        .dark .day-with-event:not(.rdp-day_outside)::after {
          background-color: hsl(var(--accent));
        }
        .dark .rdp-day_selected .day-with-event:not(.rdp-day_outside)::after,
        .dark .rdp-day_selected:hover .day-with-event:not(.rdp-day_outside)::after {
          background-color: hsl(var(--accent-foreground));
        }
      `}</style>
    </div>
  );
}
