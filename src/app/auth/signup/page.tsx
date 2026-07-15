
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Logo } from '@/components/icons/Logo';
import { Mail, Lock, Phone, ShieldQuestion, User } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const identificationTypes = [
  { value: 'cc', label: 'Cédula de Ciudadanía (CC)' },
  { value: 'ce', label: 'Cédula de Extranjería (CE)' },
  { value: 'pasaporte', label: 'Pasaporte' },
  { value: 'nit', label: 'NIT (Número de Identificación Tributaria)' },
  { value: 'otro', label: 'Otro' },
];

export default function SignUpPage() {
  // TODO: Implementar la lógica real de registro
  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    console.log('Intento de registro');
    // router.push('/auth/verify-email') o similar
  };

  return (
    <Card className="w-full max-w-lg shadow-xl">
      <CardHeader className="text-center">
         <Link href="/" className="inline-block mb-4">
          <Logo className="h-10 w-10 text-primary mx-auto" />
        </Link>
        <CardTitle className="text-2xl">Crear Cuenta de Usuario</CardTitle>
        <CardDescription>Regístrate para poder publicar tu negocio, oferta de empleo o evento.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div className="space-y-2">
              <Label htmlFor="fullName">Nombre Completo</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input id="fullName" type="text" placeholder="Juan Pérez" required className="pl-10" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Correo Electrónico</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input id="email" type="email" placeholder="tu@ejemplo.com" required className="pl-10" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="phone">Teléfono de Contacto</Label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input id="phone" type="tel" placeholder="3001234567" required className="pl-10" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="identificationType">Tipo de Identificación</Label>
               <div className="relative">
                <ShieldQuestion className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground z-10" />
                <Select required>
                  <SelectTrigger id="identificationType" className="pl-10">
                    <SelectValue placeholder="Selecciona un tipo" />
                  </SelectTrigger>
                  <SelectContent>
                    {identificationTypes.map(type => (
                      <SelectItem key={type.value} value={type.value}>{type.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="identificationNumber">Número de Identificación</Label>
            <Input id="identificationNumber" type="text" placeholder="Escribe tu número de identificación" required />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="password">Contraseña</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input id="password" type="password" required className="pl-10" placeholder="••••••••" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirmar Contraseña</Label>
              <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input id="confirmPassword" type="password" required className="pl-10" placeholder="••••••••"/>
              </div>
            </div>
          </div>
          <Button type="submit" className="w-full">
            Registrarse
          </Button>
        </form>
      </CardContent>
      <CardFooter className="flex justify-center text-sm">
        <p className="text-muted-foreground">
          ¿Ya tienes una cuenta?{' '}
          <Link href="/auth/signin" passHref>
            <Button variant="link" className="text-primary hover:text-primary/80 p-0 h-auto font-semibold">
                Inicia sesión
             </Button>
          </Link>
        </p>
      </CardFooter>
    </Card>
  );
}
