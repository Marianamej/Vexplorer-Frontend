
'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { PlaceCard } from '@/components/place/PlaceCard';
import { CategoryFilter } from '@/components/place/CategoryFilter';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, ChevronRight, XCircle, SlidersHorizontal, ListFilter, MapPin, DollarSign, Clock, Star } from 'lucide-react';
import { getPlaces } from '@/services/places';
import type { Place, PlaceCategory } from '@/types';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardTitle, CardHeader, CardFooter } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetFooter, SheetClose, SheetTrigger } from '@/components/ui/sheet';
import { Label } from '@/components/ui/label';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"


export default function HomePage() {
  const [places, setPlaces] = useState<Place[]>([]);
  const [filteredPlaces, setFilteredPlaces] = useState<Place[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // Estados de los filtros
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<PlaceCategory | 'all'>('all');
  const [selectedPrice, setSelectedPrice] = useState<string>('all');
  const [selectedRating, setSelectedRating] = useState<string>('all');
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);


  useEffect(() => {
    async function loadPlaces() {
      setIsLoading(true);
      try {
        const allPlaces = await getPlaces();
        setPlaces(allPlaces.filter(p => ['eat', 'shop', 'services'].includes(p.category)));
        setFilteredPlaces(allPlaces.filter(p => ['eat', 'shop', 'services'].includes(p.category))); 
      } catch (error) {
        console.error("Falló la carga de lugares:", error);
        // TODO: Añadir mensaje de error para el usuario
      }
      setIsLoading(false);
    }
    loadPlaces();
  }, []);

  useEffect(() => {
    let tempPlaces = places;

    // Filtro de categoría
    if (selectedCategory !== 'all') {
      tempPlaces = tempPlaces.filter(place => place.category === selectedCategory);
    }

    // Filtro de término de búsqueda
    if (searchTerm) {
      tempPlaces = tempPlaces.filter(place =>
        place.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        place.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        place.address.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    // Filtro de precio
    if (selectedPrice !== 'all') {
      tempPlaces = tempPlaces.filter(place => place.priceRange === selectedPrice);
    }

    // Filtro por calificación
    if (selectedRating !== 'all') {
      const minRating = parseInt(selectedRating, 10);
      tempPlaces = tempPlaces.filter(place => place.averageRating && place.averageRating >= minRating);
    }
    
    setFilteredPlaces(tempPlaces);
  }, [selectedCategory, searchTerm, places, selectedPrice, selectedRating]);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
  };
  
  const resetAllFilters = () => {
    setSearchTerm('');
    setSelectedCategory('all');
    setSelectedPrice('all');
    setSelectedRating('all');
    setIsMobileFiltersOpen(false);
  };
  
  const applyMobileFilters = () => {
    setIsMobileFiltersOpen(false);
    // La lógica de filtrado ya está en useEffect, así que cerrar el sheet es suficiente
  };

  const categoryDisplayNames: Record<PlaceCategory | 'all', string> = {
    'all': 'Vida y Comercio',
    'eat': 'Restaurantes',
    'shop': 'Tiendas',
    'services': 'Servicios',
    'visit': 'Sitios Turísticos',
    'go-out': 'Vida Nocturna',
  };

  const hasActiveFilters = searchTerm || selectedCategory !== 'all' || selectedPrice !== 'all' || selectedRating !== 'all';

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow">
        {/* Sección Hero */}
        <section className="relative py-20 md:py-32 bg-gradient-to-br from-primary via-primary/80 to-secondary text-primary-foreground">
          <div className="absolute inset-0 opacity-20">
             <Image 
                src="https://picsum.photos/seed/villavicencioSkyline/1920/1080" 
                alt="Villavicencio Skyline" 
                fill
                style={{objectFit: 'cover'}}
                quality={50}
                priority
                data-ai-hint="city skyline"
              />
          </div>
          <div className="container mx-auto max-w-5xl relative z-10 text-center px-4">
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight">
              Descubre Villavicencio
            </h1>
            <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
              Tu guía definitiva para explorar los mejores lugares, eventos y tours en la puerta del llano.
            </p>
            <div className="max-w-xl mx-auto">
              <div className="relative">
                <Input
                  type="text"
                  placeholder="Buscar por nombre, lugar, palabra clave..."
                  className="w-full text-lg px-6 py-4 rounded-full shadow-xl text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-primary"
                  value={searchTerm}
                  onChange={handleSearchChange}
                  aria-label="Buscar lugares"
                />
                <Button size="icon" className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full w-10 h-10 bg-primary hover:bg-primary/90 text-primary-foreground">
                  <Search className="h-5 w-5" />
                  <span className="sr-only">Buscar</span>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Sección de Filtros y Categorías */}
        <section className="py-8 bg-background sticky top-[64px] z-50 border-b shadow-sm">
          <div className="container mx-auto max-w-7xl px-4">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="w-full md:w-auto flex-shrink-0">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" className="w-full md:w-auto text-base md:text-sm">
                        <ListFilter className="mr-2 h-4 w-4" />
                        {selectedCategory === 'all' ? 'Todas las Categorías' : categoryDisplayNames[selectedCategory]}
                        <ChevronRight className="ml-auto h-4 w-4 opacity-50 md:hidden" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start" className="w-[calc(100vw-2rem)] md:w-72">
                      <DropdownMenuSeparator />
                      <CategoryFilter
                        selectedCategory={selectedCategory}
                        onSelectCategory={(category) => {
                          setSelectedCategory(category);
                        }}
                        layout="vertical"
                        className="p-1"
                        buttonClassName="w-full justify-start text-sm"
                      />
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>

              <div className="hidden md:flex flex-grow items-center gap-4">
                  <div className="relative w-full">
                     <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Select value={selectedPrice} onValueChange={setSelectedPrice}>
                        <SelectTrigger className="w-full pl-10 text-sm" aria-label="Filtrar por precio">
                          <SelectValue placeholder="Precio" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">Cualquier precio</SelectItem>
                          <SelectItem value="$">$ (Económico)</SelectItem>
                          <SelectItem value="$$">$$ (Moderado)</SelectItem>
                          <SelectItem value="$$$">$$$ (Costoso)</SelectItem>
                        </SelectContent>
                      </Select>
                  </div>
                 <div className="relative w-full">
                    <Star className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Select value={selectedRating} onValueChange={setSelectedRating}>
                      <SelectTrigger className="w-full pl-10 text-sm" aria-label="Filtrar por calificación">
                        <SelectValue placeholder="Calificación" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Cualquier calificación</SelectItem>
                        <SelectItem value="4">4 estrellas o más</SelectItem>
                        <SelectItem value="3">3 estrellas o más</SelectItem>
                        <SelectItem value="2">2 estrellas o más</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
              </div>

             <div className="md:hidden w-full">
                <Sheet open={isMobileFiltersOpen} onOpenChange={setIsMobileFiltersOpen}>
                  <SheetTrigger asChild>
                    <Button variant="outline" className="w-full">
                      <SlidersHorizontal className="mr-2 h-4 w-4" /> Más Filtros
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="bottom" className="w-full rounded-t-lg max-h-[80vh] flex flex-col">
                    <SheetHeader className="p-4 border-b">
                      <SheetTitle>Más Filtros</SheetTitle>
                      <SheetDescription>
                        Ajusta tus preferencias para encontrar el lugar perfecto.
                      </SheetDescription>
                    </SheetHeader>
                    <div className="overflow-y-auto p-4 space-y-6 flex-grow">
                      <div>
                        <Label htmlFor="price-mobile-filter" className="text-sm font-medium mb-2 block flex items-center">
                           <DollarSign className="mr-2 h-4 w-4 text-muted-foreground"/> Precio
                        </Label>
                        <Select value={selectedPrice} onValueChange={setSelectedPrice}>
                          <SelectTrigger id="price-mobile-filter" className="w-full" aria-label="Filtrar por precio">
                            <SelectValue placeholder="Precio" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">Cualquier precio</SelectItem>
                            <SelectItem value="$">$ (Económico)</SelectItem>
                            <SelectItem value="$$">$$ (Moderado)</SelectItem>
                            <SelectItem value="$$$">$$$ (Costoso)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="rating-mobile-filter" className="text-sm font-medium mb-2 block flex items-center">
                           <Star className="mr-2 h-4 w-4 text-muted-foreground"/> Calificación
                        </Label>
                        <Select value={selectedRating} onValueChange={setSelectedRating}>
                          <SelectTrigger id="rating-mobile-filter" className="w-full" aria-label="Filtrar por calificación">
                            <SelectValue placeholder="Calificación" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">Cualquier calificación</SelectItem>
                            <SelectItem value="4">4 estrellas o más</SelectItem>
                            <SelectItem value="3">3 estrellas o más</SelectItem>
                            <SelectItem value="2">2 estrellas o más</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <SheetFooter className="p-4 border-t flex flex-col sm:flex-row gap-2">
                       <Button
                          variant="ghost"
                          onClick={resetAllFilters}
                          className="w-full sm:w-auto text-destructive hover:text-destructive/80"
                          aria-label="Limpiar todos los filtros"
                        >
                          <XCircle className="mr-2 h-4 w-4" /> Limpiar
                        </Button>
                      <SheetClose asChild>
                         <Button onClick={applyMobileFilters} className="w-full sm:w-auto">
                            Aplicar Filtros
                          </Button>
                      </SheetClose>
                    </SheetFooter>
                  </SheetContent>
                </Sheet>
              </div>


              {hasActiveFilters && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={resetAllFilters}
                  className="text-destructive hover:text-destructive/80 flex-shrink-0"
                  aria-label="Limpiar todos los filtros"
                >
                  <XCircle className="mr-1.5 h-4 w-4" /> Limpiar Filtros
                </Button>
              )}
            </div>
          </div>
        </section>
        
        {/* Sección de Cuadrícula de Lugares */}
        <section id="explore" className="py-12 md:py-16 bg-muted/30">
          <div className="container mx-auto max-w-7xl px-4">
             <h2 className="text-3xl font-bold mb-2 text-foreground">
                {categoryDisplayNames[selectedCategory]}
             </h2>
             <p className="text-muted-foreground mb-8">
                {filteredPlaces.length} {filteredPlaces.length === 1 ? 'lugar encontrado' : 'lugares encontrados'}. Explora las opciones a continuación.
            </p>
            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {[...Array(8)].map((_, i) => (
                  <Card key={i} className="overflow-hidden shadow-lg flex flex-col">
                    <CardHeader className="p-0">
                       <Skeleton className="h-48 w-full" />
                    </CardHeader>
                    <CardContent className="p-4 flex-grow space-y-2">
                      <Skeleton className="h-4 w-1/4" />
                      <Skeleton className="h-6 w-3/4" />
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-1/2" />
                    </CardContent>
                     <CardFooter className="p-4 pt-0">
                       <Button asChild variant="outline" size="sm" className="w-full">
                          <Link href="#">
                            Ver Detalles
                          </Link>
                        </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            ) : filteredPlaces.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredPlaces.map((place) => (
                  <PlaceCard key={place.id} place={place} />
                ))}
              </div>
            ) : (
              <Card className="col-span-full">
                <CardContent className="py-16 text-center">
                  <Search className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-2xl font-semibold mb-2">No se encontraron lugares</h3>
                  <p className="text-muted-foreground mb-6">
                    Intenta ajustar tus filtros o busca por otra categoría.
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
    </div>
  );
}

    