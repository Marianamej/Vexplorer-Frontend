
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

export default function NewPlacePage() {
    const [sidebarOpen, setSidebarOpen] = useState(true);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // TODO: Implementar la lógica para guardar el nuevo lugar
        console.log('Formulario enviado');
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
              <SidebarMenuButton href="/dashboard/places" isActive tooltip="Mis Negocios">
                <Building />
                <span>Mis Negocios</span>
              </SidebarMenuButton>
               <SidebarMenuSub>
                <SidebarMenuSubItem>
                  <SidebarMenuSubButton href="/dashboard/places/new" isActive>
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
                    <CardTitle className="text-2xl">Añadir un Nuevo Negocio</CardTitle>
                    <CardDescription>
                        Completa la información para que tu restaurante, tienda o servicio aparezca en la plataforma.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="placeName">Nombre del Negocio</Label>
                            <Input id="placeName" placeholder="Ej: Restaurante El Llanerazo" required />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="category">Categoría</Label>
                            <Select required>
                                <SelectTrigger id="category">
                                    <SelectValue placeholder="Selecciona una categoría" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="eat">Restaurante / Comida</SelectItem>
                                    <SelectItem value="shop">Tienda / Comercio</SelectItem>
                                    <SelectItem value="services">Servicio</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        
                        <div className="space-y-2">
                            <Label htmlFor="description">Descripción</Label>
                            <Textarea id="description" placeholder="Describe tu negocio, qué lo hace especial, qué ofreces..." required />
                        </div>
                        
                        <div className="space-y-2">
                            <Label htmlFor="address">Dirección</Label>
                            <Input id="address" placeholder="Ej: Calle 40 #25-10, Barrio Centro" required />
                        </div>

                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="phone">Teléfono de Contacto</Label>
                                <Input id="phone" type="tel" placeholder="Ej: 3001234567" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="website">Sitio Web (Opcional)</Label>
                                <Input id="website" type="url" placeholder="Ej: www.sunegocio.com" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label>Horario de Atención</Label>
                            <div className="p-4 border rounded-md space-y-2">
                                <p className="text-sm text-muted-foreground">Define tu horario. (Funcionalidad futura)</p>
                                <Button type="button" variant="outline" size="sm">Añadir Horario</Button>
                            </div>
                        </div>
                        
                        <div className="space-y-2">
                            <Label htmlFor="images">Imágenes del Negocio</Label>
                            <Input id="images" type="file" multiple />
                            <p className="text-xs text-muted-foreground">Puedes subir varias imágenes. La primera será la principal.</p>
                        </div>
                        
                        <div className="flex justify-end gap-2">
                            <Button type="button" variant="outline" asChild>
                                <Link href="/dashboard">Cancelar</Link>
                            </Button>
                            <Button type="submit">Publicar Negocio</Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}

    