
'use client';

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import {
  Building,
  Calendar,
  ChevronLeft,
  Landmark,
  LayoutDashboard,
  LogOut,
  PlusCircle,
  Settings,
} from 'lucide-react';
import { Logo } from '@/components/icons/Logo';
import { ModeToggle } from '@/components/mode-toggle';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import Link from 'next/link';
import { useState } from 'react';

export default function NewTourPage() {
    const [sidebarOpen, setSidebarOpen] = useState(true);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // TODO: Implementar la lógica para guardar el nuevo tour/sitio turístico
        console.log('Formulario de tour enviado');
    };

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
              <SidebarMenuButton href="/dashboard" tooltip="Dashboard">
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
              <SidebarMenuButton href="/dashboard/tours" isActive tooltip="Mis Tours">
                <Landmark />
                <span>Mis Tours</span>
              </SidebarMenuButton>
              <SidebarMenuSub>
                <SidebarMenuSubItem>
                  <SidebarMenuSubButton href="/dashboard/tours/new" isActive>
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
             <Button asChild variant="outline" size="sm">
                <Link href="/dashboard">
                    <ChevronLeft className="mr-2 h-4 w-4"/>
                    Volver al Dashboard
                </Link>
            </Button>
          </div>
          <div className="flex items-center gap-2">
            <ModeToggle />
            <Avatar>
              <AvatarImage src="https://picsum.photos/seed/user1/40/40" alt="Usuario" data-ai-hint="person avatar" />
              <AvatarFallback>U1</AvatarFallback>
            </Avatar>
          </div>
        </header>

        <main className="flex-1 p-6 space-y-6 max-w-4xl mx-auto w-full">
            <Card>
                <CardHeader>
                    <CardTitle className="text-2xl">Añadir un Nuevo Tour o Sitio Turístico</CardTitle>
                    <CardDescription>
                        Publica tu tour, actividad ecoturística o sitio de interés para que los visitantes lo descubran.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="tourName">Nombre del Tour o Sitio</Label>
                            <Input id="tourName" placeholder="Ej: Bioparque Los Ocarros" required />
                        </div>
                        
                        <div className="space-y-2">
                            <Label htmlFor="tourDescription">Descripción</Label>
                            <Textarea id="tourDescription" placeholder="Describe el lugar, la actividad, qué incluye, duración, etc." required />
                        </div>
                        
                        <div className="space-y-2">
                            <Label htmlFor="tourAddress">Dirección o Punto de Encuentro</Label>
                            <Input id="tourAddress" placeholder="Ej: Km 3 Vía Restrepo" required />
                        </div>

                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="tourContact">Teléfono de Contacto</Label>
                                <Input id="tourContact" type="tel" placeholder="Ej: 3001234567" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="tourWebsite">Sitio Web (Opcional)</Label>
                                <Input id="tourWebsite" type="url" placeholder="Ej: www.misitio.com" />
                            </div>
                        </div>

                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                             <div className="space-y-2">
                                <Label htmlFor="tourPrice">Precio</Label>
                                <Input id="tourPrice" placeholder="Ej: $50.000 por persona" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="tourHours">Horario</Label>
                                <Input id="tourHours" placeholder="Ej: Martes-Domingo 9am-5pm" />
                            </div>
                        </div>
                        
                        <div className="space-y-2">
                            <Label htmlFor="tourImages">Imágenes</Label>
                            <Input id="tourImages" type="file" multiple />
                            <p className="text-xs text-muted-foreground">Sube las mejores fotos del lugar o la actividad.</p>
                        </div>
                        
                        <div className="flex justify-end gap-2">
                            <Button type="button" variant="outline" asChild>
                                <Link href="/dashboard">Cancelar</Link>
                            </Button>
                            <Button type="submit">Publicar Tour</Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}

    