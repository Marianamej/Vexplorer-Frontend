'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Logo } from '@/components/icons/Logo';
import { Mail, ArrowLeft } from 'lucide-react';

export default function ForgotPasswordPage() {
  // TODO: Implementar la lógica real de recuperación de contraseña
  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    console.log('Intento de recuperación de contraseña');
    // Mostrar mensaje de éxito
  };

  return (
    <Card className="w-full max-w-md shadow-xl">
      <CardHeader className="text-center">
        <Link href="/" className="inline-block mb-4">
          <Logo className="h-10 w-10 text-primary mx-auto" />
        </Link>
        <CardTitle className="text-2xl">Recuperar Contraseña</CardTitle>
        <CardDescription>Ingresa tu correo electrónico para recibir instrucciones.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Correo Electrónico</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input id="email" type="email" placeholder="tu@ejemplo.com" required className="pl-10" />
            </div>
          </div>
          <Button type="submit" className="w-full">
            Enviar Instrucciones
          </Button>
        </form>
      </CardContent>
      <CardFooter className="flex justify-center">
        <Link href="/auth/signin" passHref>
          <Button variant="ghost" className="text-sm text-muted-foreground hover:text-primary">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Volver a Iniciar Sesión
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
