
'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { PlanCard } from '@/components/plan/PlanCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, XCircle, CalendarDays, Tag, DollarSignIcon, Filter } from 'lucide-react';
import { getPlans } from '@/services/plans';
import type { Plan, PlanCategory } from '@/types';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent } from '@/components/ui/card';
import { PlanCategoryFilter } from '@/components/plan/PlanCategoryFilter';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"


export default function PlansPage() {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [filteredPlans, setFilteredPlans] = useState<Plan[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Estados de los filtros
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<PlanCategory | 'all'>('all');
  const [selectedDateRange, setSelectedDateRange] = useState<string>('all'); // 'todos', 'hoy', 'esta_semana', 'este_mes'
  const [selectedPrice, setSelectedPrice] = useState<string>('all'); // 'todos', 'gratis', 'pago'

  useEffect(() => {
    async function loadPlans() {
      setIsLoading(true);
      try {
        const allPlans = await getPlans();
        setPlans(allPlans);
        setFilteredPlans(allPlans);
      } catch (error) {
        console.error("Falló la carga de planes:", error);
        // TODO: Añadir mensaje de error para el usuario
      }
      setIsLoading(false);
    }
    loadPlans();
  }, []);

  useEffect(() => {
    let tempPlans = plans;

    // Filtro de categoría
    if (selectedCategory !== 'all') {
      tempPlans = tempPlans.filter(plan => plan.category === selectedCategory);
    }

    // Filtro de término de búsqueda
    if (searchTerm) {
      tempPlans = tempPlans.filter(plan =>
        plan.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        plan.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (plan.tags && plan.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase())))
      );
    }

    // Filtro de rango de fechas (simplificado)
    if (selectedDateRange !== 'all') {
      const now = new Date();
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      if (selectedDateRange === 'today') {
        tempPlans = tempPlans.filter(plan => new Date(plan.date) >= today && new Date(plan.date) < new Date(today.getTime() + 24 * 60 * 60 * 1000) );
      } else if (selectedDateRange === 'this_week') {
        const endOfWeek = new Date(today.getTime() + (6 - today.getDay()) * 24 * 60 * 60 * 1000);
        tempPlans = tempPlans.filter(plan => new Date(plan.date) >= today && new Date(plan.date) <= endOfWeek);
      } else if (selectedDateRange === 'this_month') {
        const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);
         tempPlans = tempPlans.filter(plan => new Date(plan.date) >= today && new Date(plan.date) <= endOfMonth);
      }
    }
    
    // Filtro de precio
    if (selectedPrice !== 'all') {
        if (selectedPrice === 'free') {
            tempPlans = tempPlans.filter(plan => plan.price?.toLowerCase() === 'gratis' || plan.price?.toLowerCase().includes('libre'));
        } else if (selectedPrice === 'paid') {
            tempPlans = tempPlans.filter(plan => plan.price?.toLowerCase() !== 'gratis' && !plan.price?.toLowerCase().includes('libre'));
        }
    }

    setFilteredPlans(tempPlans);
  }, [searchTerm, selectedCategory, selectedDateRange, selectedPrice, plans]);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
  };

  const resetAllFilters = () => {
    setSearchTerm('');
    setSelectedCategory('all');
    setSelectedDateRange('all');
    setSelectedPrice('all');
  };
  
  const hasActiveFilters = searchTerm || selectedCategory !== 'all' || selectedDateRange !== 'all' || selectedPrice !== 'all';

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
              Planes y Eventos en Villavicencio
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
                  aria-label="Buscar planes y eventos"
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
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="w-full md:w-auto">
                    <Filter className="mr-2 h-4 w-4" /> 
                    Filtros
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-64 p-2">
                  <DropdownMenuLabel>Filtrar Por</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuGroup>
                    <div className="px-2 py-1.5">
                      <label htmlFor="date-filter-dropdown" className="text-sm font-medium text-muted-foreground flex items-center mb-1"><CalendarDays className="mr-2 h-4 w-4" />Fecha</label>
                      <Select value={selectedDateRange} onValueChange={setSelectedDateRange}>
                        <SelectTrigger id="date-filter-dropdown" aria-label="Filtrar por fecha">
                          <SelectValue placeholder="Fecha" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">Cualquier fecha</SelectItem>
                          <SelectItem value="today">Hoy</SelectItem>
                          <SelectItem value="this_week">Esta semana</SelectItem>
                          <SelectItem value="this_month">Este mes</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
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

              <div className="w-full md:w-auto md:flex-grow">
                <PlanCategoryFilter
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
        
        {/* Sección de Cuadrícula de Planes */}
        <section className="py-10 md:py-12 bg-background">
          <div className="container mx-auto max-w-7xl px-4">
            <div className="mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                Próximos Eventos
              </h2>
              <p className="text-muted-foreground">Descubre qué está pasando en Villavicencio.</p>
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
            ) : filteredPlans.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredPlans.map((plan) => (
                  <PlanCard key={plan.id} plan={plan} />
                ))}
              </div>
            ) : (
              <Card className="col-span-full">
                <CardContent className="py-16 text-center">
                  <CalendarDays className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-2xl font-semibold mb-2">No se encontraron planes o eventos</h3>
                  <p className="text-muted-foreground mb-6">
                    Intenta ajustar tus filtros o revisa más tarde.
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
