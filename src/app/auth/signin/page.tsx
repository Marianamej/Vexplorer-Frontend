'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Logo } from '@/components/icons/Logo';
import { Mail, Lock } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function SignInPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setIsLoading(true);

    // Simular una llamada a la API de autenticación
    setTimeout(() => {
      if (email === 'usuario1@gmail.com' && password === '123456') {
        toast({
          title: 'Inicio de Sesión Exitoso',
          description: 'Bienvenido de vuelta.',
        });
        router.push('/dashboard'); // Redirigir al panel de usuario
      } else if (email === 'admin1@gmail.com' && password === '123456') {
        toast({
          title: 'Inicio de Sesión de Administrador',
          description: 'Bienvenido al panel de administración.',
        });
        router.push('/admin'); // Redirigir al panel de administración
      } else {
        toast({
          variant: 'destructive',
          title: 'Error de Autenticación',
          description: 'Correo electrónico o contraseña incorrectos.',
        });
      }
      setIsLoading(false);
    }, 1000);
  };

  return (
    <Card className="w-full max-w-md shadow-xl">
      <CardHeader className="text-center">
        <Link href="/" className="inline-block mb-4">
          <Logo className="h-10 w-10 text-primary mx-auto" />
        </Link>
        <CardTitle className="text-2xl">Iniciar Sesión</CardTitle>
        <CardDescription>Accede a tu cuenta para gestionar tus publicaciones.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Correo Electrónico</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                id="email" 
                type="email" 
                placeholder="tu@ejemplo.com" 
                required 
                className="pl-10" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isLoading}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Contraseña</Label>
             <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                id="password" 
                type="password" 
                required 
                className="pl-10" 
                placeholder="••••••••" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading}
              />
            </div>
          </div>
          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? 'Iniciando...' : 'Iniciar Sesión'}
          </Button>
        </form>
      </CardContent>
      <CardFooter className="flex flex-col items-center space-y-2 text-sm">
        <Link href="/auth/forgot-password" passHref>
          <Button variant="link" className="text-muted-foreground hover:text-primary p-0 h-auto">
            ¿Olvidaste tu contraseña?
          </Button>
        </Link>
        <p className="text-muted-foreground">
          ¿No tienes una cuenta?{' '}
          <Link href="/auth/signup" passHref>
             <Button variant="link" className="text-primary hover:text-primary/80 p-0 h-auto font-semibold">
                Regístrate
             </Button>
          </Link>
        </p>
      </CardFooter>
    </Card>
  );
}
