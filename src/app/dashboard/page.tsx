
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
  SidebarTrigger,
  SidebarInset,
} from '@/components/ui/sidebar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Skeleton } from '@/components/ui/skeleton';
import { Logo } from '@/components/icons/Logo';
import { ModeToggle } from '@/components/mode-toggle';
import { LayoutDashboard, Settings, LogOut, PlusCircle, Building, Calendar, Landmark } from 'lucide-react';


export default function UserDashboardPage() {
  const [stats, setStats] = useState({ myPlaces: 3, myEvents: 1, myTours: 1 });
  const [isLoading, setIsLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    // Simular carga de datos del usuario
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  }, []);


  return (
    <SidebarProvider defaultOpen={sidebarOpen} onOpenChange={setSidebarOpen}>
      <Sidebar collapsible="icon">
        <SidebarHeader className="p-4">
          <div className="flex items-center gap-2">
            <Logo className="w-7 h-7 text-primary" />
            <h2 className="text-lg font-semibold group-data-[collapsible=icon]:hidden">Panel de Usuario</h2>
          </div>
        </SidebarHeader>
        <SidebarContent className="p-2">
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton href="/dashboard" isActive tooltip="Dashboard">
                <LayoutDashboard />
                <span>Dashboard</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton href="/dashboard/places" tooltip="Mis Negocios">
                <Building />
                <span>Mis Negocios</span>
              </SidebarMenuButton>
               <SidebarMenuSub>
                <SidebarMenuSubItem>
                  <SidebarMenuSubButton href="/dashboard/places/new">
                    <PlusCircle className="text-green-500" />
                    <span>Añadir Negocio</span>
                  </SidebarMenuSubButton>
                </SidebarMenuSubItem>
              </SidebarMenuSub>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton href="/dashboard/events" tooltip="Mis Eventos">
                <Calendar />
                <span>Mis Eventos</span>
              </SidebarMenuButton>
              <SidebarMenuSub>
                <SidebarMenuSubItem>
                  <SidebarMenuSubButton href="/dashboard/events/new">
                    <PlusCircle className="text-green-500" />
                    <span>Añadir Evento</span>
                  </SidebarMenuSubButton>
                </SidebarMenuSubItem>
              </SidebarMenuSub>
            </SidebarMenuItem>
             <SidebarMenuItem>
              <SidebarMenuButton href="/dashboard/tours" tooltip="Mis Tours">
                <Landmark />
                <span>Mis Tours</span>
              </SidebarMenuButton>
              <SidebarMenuSub>
                <SidebarMenuSubItem>
                  <SidebarMenuSubButton href="/dashboard/tours/new">
                    <PlusCircle className="text-green-500" />
                    <span>Añadir Tour</span>
                  </SidebarMenuSubButton>
                </SidebarMenuSubItem>
              </SidebarMenuSub>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter className="p-2">
           <SidebarMenu>
             <SidebarMenuItem>
                <SidebarMenuButton href="/dashboard/settings" tooltip="Configuración">
                    <Settings />
                    <span>Configuración</span>
                </SidebarMenuButton>
             </SidebarMenuItem>
             <SidebarMenuItem>
                <SidebarMenuButton href="/" tooltip="Cerrar Sesión">
                    <LogOut />
                    <span>Cerrar Sesión</span>
                </SidebarMenuButton>
             </SidebarMenuItem>
           </SidebarMenu>
        </SidebarFooter>
      </Sidebar>

      <SidebarInset>
        <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6 py-4">
          <SidebarTrigger className="sm:hidden" />
          <div className="flex-1">
            <h1 className="text-2xl font-semibold">Dashboard</h1>
          </div>
          <div className="flex items-center gap-2">
            <ModeToggle />
            <Avatar>
              <AvatarImage src="https://picsum.photos/seed/user1/40/40" alt="Usuario" data-ai-hint="person avatar" />
              <AvatarFallback>U1</AvatarFallback>
            </Avatar>
          </div>
        </header>

        <main className="flex-1 p-6 space-y-6 max-w-7xl mx-auto w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Mis Negocios Publicados</CardTitle>
                <Building className="h-5 w-5 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                {isLoading ? <Skeleton className="h-8 w-1/3" /> : <div className="text-3xl font-bold">{stats?.myPlaces}</div>}
                 <Button size="sm" className="mt-2" asChild>
                    <Link href="/dashboard/places">Ver mis negocios</Link>
                 </Button>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Mis Eventos Publicados</CardTitle>
                <Calendar className="h-5 w-5 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                {isLoading ? <Skeleton className="h-8 w-1/3" /> : <div className="text-3xl font-bold">{stats?.myEvents}</div>}
                 <Button size="sm" className="mt-2" asChild>
                    <Link href="/dashboard/events">Ver mis eventos</Link>
                </Button>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Mis Tours Publicados</CardTitle>
                <Landmark className="h-5 w-5 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                 {isLoading ? <Skeleton className="h-8 w-1/3" /> : <div className="text-3xl font-bold">{stats?.myTours}</div>}
                 <Button size="sm" className="mt-2" asChild>
                    <Link href="/dashboard/tours">Ver mis tours</Link>
                 </Button>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Publica Algo Nuevo</CardTitle>
              <CardDescription>¿Qué te gustaría añadir a la plataforma hoy?</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-4">
                <Button variant="outline" size="lg" asChild>
                    <Link href="/dashboard/places/new">
                        <PlusCircle className="mr-2 h-5 w-5" />
                        Añadir un Negocio
                    </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                    <Link href="/dashboard/events/new">
                        <PlusCircle className="mr-2 h-5 w-5" />
                        Crear un Evento
                    </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                    <Link href="/dashboard/tours/new">
                        <PlusCircle className="mr-2 h-5 w-5" />
                        Publicar un Tour
                    </Link>
                </Button>
            </CardContent>
          </Card>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
