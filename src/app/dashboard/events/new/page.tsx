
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import Link from 'next/link';
import { useState } from 'react';

export default function NewEventPage() {
    const [sidebarOpen, setSidebarOpen] = useState(true);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // TODO: Implementar la lógica para guardar el nuevo evento
        console.log('Formulario de evento enviado');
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
              <SidebarMenuButton href="/dashboard/events" isActive tooltip="Mis Eventos">
                <Calendar />
                <span>Mis Eventos</span>
              </SidebarMenuButton>
              <SidebarMenuSub>
                <SidebarMenuSubItem>
                  <SidebarMenuSubButton href="/dashboard/events/new" isActive>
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
                    <CardTitle className="text-2xl">Añadir un Nuevo Evento</CardTitle>
                    <CardDescription>
                        Comparte tu evento con la comunidad. Festivales, conciertos, talleres, y más.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="eventName">Nombre del Evento</Label>
                            <Input id="eventName" placeholder="Ej: Concierto de Joropo al Parque" required />
                        </div>

                         <div className="space-y-2">
                            <Label htmlFor="eventCategory">Categoría del Evento</Label>
                            <Select required>
                                <SelectTrigger id="eventCategory">
                                    <SelectValue placeholder="Selecciona una categoría" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="music">Música</SelectItem>
                                    <SelectItem value="sports">Deportes</SelectItem>
                                    <SelectItem value="culture">Cultura</SelectItem>
                                    <SelectItem value="family">Familiar</SelectItem>
                                    <SelectItem value="food">Gastronomía</SelectItem>
                                    <SelectItem value="workshop">Taller</SelectItem>
                                    <SelectItem value="conference">Conferencia</SelectItem>
                                    <SelectItem value="nature">Naturaleza</SelectItem>
                                    <SelectItem value="other">Otro</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        
                        <div className="space-y-2">
                            <Label htmlFor="eventDescription">Descripción del Evento</Label>
                            <Textarea id="eventDescription" placeholder="Describe de qué trata el evento, quiénes participarán, etc." required />
                        </div>

                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="eventDate">Fecha del Evento</Label>
                                <Input id="eventDate" type="date" required />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="eventTime">Hora del Evento</Label>
                                <Input id="eventTime" type="text" placeholder="Ej: 7:00 PM - 11:00 PM" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="eventLocation">Ubicación</Label>
                            <Input id="eventLocation" placeholder="Ej: Parque Los Fundadores" required />
                        </div>
                        
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="eventPrice">Precio</Label>
                                <Input id="eventPrice" placeholder="Ej: Gratis, $20.000, etc." />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="eventWebsite">Sitio Web o de Entradas (Opcional)</Label>
                                <Input id="eventWebsite" type="url" placeholder="Ej: www.tuboleta.com/evento" />
                            </div>
                        </div>
                        
                        <div className="space-y-2">
                            <Label htmlFor="eventImages">Imágenes del Evento</Label>
                            <Input id="eventImages" type="file" multiple />
                            <p className="text-xs text-muted-foreground">Sube el afiche o fotos promocionales.</p>
                        </div>
                        
                        <div className="flex justify-end gap-2">
                            <Button type="button" variant="outline" asChild>
                                <Link href="/dashboard">Cancelar</Link>
                            </Button>
                            <Button type="submit">Publicar Evento</Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}

    