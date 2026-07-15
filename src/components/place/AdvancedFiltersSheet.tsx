
'use client';

import { useState, useEffect } from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetFooter } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { MapPin, DollarSign, Clock } from 'lucide-react';

interface AdvancedFiltersSheetProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  initialCity: string;
  initialPrice: string;
  initialHorario: string;
  onApplyFilters: (filters: { city: string; price: string; horario: string }) => void;
  onResetFilters: () => void;
}

export function AdvancedFiltersSheet({
  isOpen,
  onOpenChange,
  initialCity,
  initialPrice,
  initialHorario,
  onApplyFilters,
  onResetFilters,
}: AdvancedFiltersSheetProps) {
  const [city, setCity] = useState(initialCity);
  const [price, setPrice] = useState(initialPrice);
  const [horario, setHorario] = useState(initialHorario);

  // Sincronizar el estado local de la hoja con el estado padre cuando la hoja se abre o cambian los valores iniciales
  useEffect(() => {
    if (isOpen) {
      setCity(initialCity);
      setPrice(initialPrice);
      setHorario(initialHorario);
    }
  }, [isOpen, initialCity, initialPrice, initialHorario]);

  const handleApply = () => {
    onApplyFilters({ city, price, horario });
  };

  const handleReset = () => {
    setCity('all');
    setPrice('all');
    setHorario('all');
    onResetFilters(); 
  };

  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetContent className="w-[350px] sm:w-[450px]">
        <SheetHeader>
          <SheetTitle>Filtros Avanzados</SheetTitle>
          <SheetDescription>
            Ajusta tus preferencias para encontrar el lugar perfecto.
          </SheetDescription>
        </SheetHeader>
        <div className="grid gap-6 py-6">
          <div className="grid gap-2">
            <Label htmlFor="city-filter" className="flex items-center">
              <MapPin className="h-4 w-4 mr-2 text-muted-foreground" /> Ciudad
            </Label>
            <Select value={city} onValueChange={setCity} >
              <SelectTrigger id="city-filter" className="w-full">
                <SelectValue placeholder="Selecciona una ciudad" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas las ciudades</SelectItem>
                <SelectItem value="villavicencio">Villavicencio</SelectItem>
                {/* Añadir más ciudades si es necesario */}
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="price-filter" className="flex items-center">
              <DollarSign className="h-4 w-4 mr-2 text-muted-foreground" /> Precio
            </Label>
            <Select value={price} onValueChange={setPrice}>
              <SelectTrigger id="price-filter" className="w-full">
                <SelectValue placeholder="Selecciona un rango de precio" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Cualquiera</SelectItem>
                <SelectItem value="$">$ (Económico)</SelectItem>
                <SelectItem value="$$">$$ (Moderado)</SelectItem>
                <SelectItem value="$$$">$$$ (Costoso)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="horario-filter" className="flex items-center">
              <Clock className="h-4 w-4 mr-2 text-muted-foreground" /> Horario
            </Label>
            <Select value={horario} onValueChange={setHorario}>
              <SelectTrigger id="horario-filter" className="w-full">
                <SelectValue placeholder="Selecciona un horario" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Cualquiera</SelectItem>
                <SelectItem value="open">Abierto ahora</SelectItem>
                <SelectItem value="morning">Mañana</SelectItem>
                <SelectItem value="afternoon">Tarde</SelectItem>
                <SelectItem value="night">Noche</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <SheetFooter className="flex flex-col sm:flex-row gap-2 pt-4">
          <Button variant="outline" onClick={handleReset} className="w-full sm:w-auto">
            Limpiar Filtros
          </Button>
          <Button onClick={handleApply} className="w-full sm:w-auto">
            Aplicar Filtros
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
