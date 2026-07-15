
'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { JobCard } from '@/components/job/JobCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, XCircle, Briefcase, MapPin, Filter } from 'lucide-react';
import { getJobs } from '@/services/jobs';
import type { Job, EmploymentType } from '@/types';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardHeader, CardFooter } from '@/components/ui/card';

const employmentTypeOptions: { value: EmploymentType | 'all'; label: string }[] = [
  { value: 'all', label: 'Cualquier Tipo' },
  { value: 'full-time', label: 'Tiempo Completo' },
  { value: 'part-time', label: 'Medio Tiempo' },
  { value: 'contract', label: 'Contrato' },
  { value: 'temporary', label: 'Temporal' },
  { value: 'internship', label: 'Pasantía' },
];

const locationOptions = [
  { value: 'all', label: 'Cualquier Ubicación' },
  { value: 'villavicencio', label: 'Villavicencio' },
  { value: 'remoto', label: 'Remoto' },
];

export default function JobsPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [filteredJobs, setFilteredJobs] = useState<Job[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Estados de los filtros
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedEmploymentType, setSelectedEmploymentType] = useState<EmploymentType | 'all'>('all');
  const [selectedLocation, setSelectedLocation] = useState<string>('all');

  useEffect(() => {
    async function loadJobs() {
      setIsLoading(true);
      try {
        const allJobs = await getJobs();
        setJobs(allJobs);
        setFilteredJobs(allJobs);
      } catch (error) {
        console.error("Falló la carga de empleos:", error);
        // TODO: Añadir mensaje de error para el usuario
      }
      setIsLoading(false);
    }
    loadJobs();
  }, []);

  useEffect(() => {
    let tempJobs = jobs;

    if (searchTerm) {
      tempJobs = tempJobs.filter(job =>
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (job.skills && job.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase())))
      );
    }

    if (selectedEmploymentType !== 'all') {
      tempJobs = tempJobs.filter(job => job.employmentType === selectedEmploymentType);
    }

    if (selectedLocation !== 'all') {
      if (selectedLocation === 'villavicencio') {
        tempJobs = tempJobs.filter(job => job.location.toLowerCase().includes('villavicencio') && !job.isRemote);
      } else if (selectedLocation === 'remoto') {
        tempJobs = tempJobs.filter(job => job.isRemote);
      }
    }

    setFilteredJobs(tempJobs);
  }, [searchTerm, selectedEmploymentType, selectedLocation, jobs]);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
  };

  const resetAllFilters = () => {
    setSearchTerm('');
    setSelectedEmploymentType('all');
    setSelectedLocation('all');
  };
  
  const hasActiveFilters = searchTerm || selectedEmploymentType !== 'all' || selectedLocation !== 'all';

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow">
        {/* Sección Hero */}
        <section className="relative py-16 md:py-24 bg-gradient-to-br from-primary via-primary/80 to-accent text-primary-foreground">
          <div className="absolute inset-0 opacity-10">
             <Image 
                src="https://picsum.photos/seed/jobSearchBg/1920/1080" 
                alt="Fondo de búsqueda de empleo" 
                fill
                style={{objectFit: 'cover'}}
                quality={50}
                priority
                data-ai-hint="office people"
              />
          </div>
          <div className="container mx-auto max-w-4xl relative z-10 text-center px-4">
            <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
              Encuentra tu Próximo Empleo en Villavicencio
            </h1>
            <p className="text-lg md:text-xl mb-6 max-w-2xl mx-auto">
              Oportunidades laborales para impulsar tu carrera en la puerta del llano.
            </p>
             <div className="max-w-lg mx-auto">
              <div className="relative">
                <Input
                  type="text"
                  placeholder="Buscar por cargo, empresa, habilidad..."
                  className="w-full text-base px-5 py-3 rounded-full shadow-lg text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-ring"
                  value={searchTerm}
                  onChange={handleSearchChange}
                  aria-label="Buscar empleos"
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
              <p className="text-sm font-medium text-foreground hidden md:block">
                <Filter className="inline-block mr-2 h-4 w-4" />
                Filtra tu búsqueda:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:flex md:items-center gap-4 w-full md:w-auto">
                <Select value={selectedEmploymentType} onValueChange={(value) => setSelectedEmploymentType(value as EmploymentType | 'all')}>
                  <SelectTrigger className="w-full md:w-[180px]" aria-label="Filtrar por tipo de contrato">
                    <SelectValue placeholder="Tipo de contrato" />
                  </SelectTrigger>
                  <SelectContent>
                    {employmentTypeOptions.map(opt => (
                      <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                  <SelectTrigger className="w-full md:w-[180px]" aria-label="Filtrar por ubicación">
                    <SelectValue placeholder="Ubicación" />
                  </SelectTrigger>
                  <SelectContent>
                    {locationOptions.map(opt => (
                      <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              {hasActiveFilters && (
                <Button
                  variant="ghost"
                  onClick={resetAllFilters}
                  className="w-full md:w-auto text-destructive hover:text-destructive/80"
                  aria-label="Limpiar todos los filtros"
                >
                  <XCircle className="mr-2 h-4 w-4" /> Limpiar filtros
                </Button>
              )}
            </div>
          </div>
        </section>
        
        {/* Sección de Cuadrícula de Empleos */}
        <section className="py-10 md:py-12 bg-background">
          <div className="container mx-auto max-w-7xl px-4">
            <div className="mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                Ofertas de Empleo Recientes
              </h2>
              <p className="text-muted-foreground">Explora las últimas vacantes disponibles.</p>
            </div>

            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                   <Card key={i} className="overflow-hidden shadow-lg flex flex-col">
                    <CardHeader className="p-4">
                      <div className="flex items-start space-x-3">
                        <Skeleton className="h-12 w-12 rounded-md" />
                        <div className="flex-1 space-y-2">
                           <Skeleton className="h-5 w-3/4" />
                           <Skeleton className="h-4 w-1/2" />
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="p-4 flex-grow space-y-2.5">
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-2/3" />
                      <div className="flex flex-wrap gap-2 pt-2">
                        <Skeleton className="h-6 w-24 rounded-full" />
                        <Skeleton className="h-6 w-20 rounded-full" />
                      </div>
                    </CardContent>
                     <CardFooter className="p-4 border-t flex items-center justify-between">
                       <Skeleton className="h-6 w-28" />
                       <Skeleton className="h-9 w-24 rounded-md" />
                    </CardFooter>
                  </Card>
                ))}
              </div>
            ) : filteredJobs.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredJobs.map((job) => (
                  <JobCard key={job.id} job={job} />
                ))}
              </div>
            ) : (
              <Card className="col-span-full">
                <CardContent className="py-16 text-center">
                  <Briefcase className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-2xl font-semibold mb-2">No se encontraron ofertas de empleo</h3>
                  <p className="text-muted-foreground mb-6">
                    Intenta ajustar tus filtros o revisa más tarde. Nuevas oportunidades se publican constantemente.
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
