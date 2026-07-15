'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { PlaceCard } from '@/components/place/PlaceCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { getPlaces } from '@/services/places';
import type { Place } from '@/types';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent } from '@/components/ui/card';

export default function ToursPage() {
  const [tours, setTours] = useState<Place[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadTours() {
      setIsLoading(true);
      try {
        const allPlaces = await getPlaces();
        // Filtrar solo por lugares que son de categoría 'visit' para la página de tours
        const tourPlaces = allPlaces.filter(p => p.category === 'visit');
        setTours(tourPlaces);
      } catch (error) {
        console.error("Falló la carga de tours:", error);
      }
      setIsLoading(false);
    }
    loadTours();
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow">
        {/* Sección Hero */}
        <section className="relative py-16 md:py-24 bg-gradient-to-br from-green-500 via-green-600 to-cyan-500 text-white">
          <div className="absolute inset-0 opacity-15">
             <Image 
                src="https://picsum.photos/seed/toursBackground/1920/1080" 
                alt="Paisaje llanero" 
                fill
                style={{objectFit: 'cover'}}
                quality={50}
                priority
                data-ai-hint="landscape nature"
              />
          </div>
          <div className="container mx-auto max-w-4xl relative z-10 text-center px-4">
            <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
              Tours y Actividades Imperdibles
            </h1>
            <p className="text-lg md:text-xl mb-6 max-w-2xl mx-auto">
              Vive la aventura llanera. Explora la naturaleza, cultura y atracciones únicas de Villavicencio y sus alrededores.
            </p>
          </div>
        </section>
        
        {/* Sección de Cuadrícula de Tours */}
        <section className="py-10 md:py-12 bg-muted/30">
          <div className="container mx-auto max-w-7xl px-4">
            <div className="mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                Explora y Descubre
              </h2>
              <p className="text-muted-foreground">Actividades y lugares que no te puedes perder.</p>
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
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : tours.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {tours.map((tour) => (
                  <PlaceCard key={tour.id} place={tour} />
                ))}
              </div>
            ) : (
              <Card className="col-span-full">
                <CardContent className="py-16 text-center">
                  <Search className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-2xl font-semibold mb-2">No se encontraron tours</h3>
                  <p className="text-muted-foreground">
                    Estamos trabajando para añadir nuevas aventuras. ¡Vuelve pronto!
                  </p>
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
