
'use client';

import { useState } from 'react';
import Link from 'next/link';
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
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Logo } from '@/components/icons/Logo';
import { ModeToggle } from '@/components/mode-toggle';
import { LayoutDashboard, Settings, LogOut, PlusCircle, Building, Calendar, Landmark, ChevronLeft, MoreHorizontal, FilePenLine, Trash2 } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';


// Mock data for user's places
const userPlaces = [
  { id: '1', name: 'Restaurante El Llanerazo', category: 'Restaurante', status: 'Aprobado', createdAt: '2023-10-26' },
  { id: '5', name: 'Café Aroma del Llano', category: 'Restaurante', status: 'Pendiente', createdAt: '2023-11-15' },
  { id: '9', name: 'Moda Urbana Boutique', category: 'Tienda', status: 'Aprobado', createdAt: '2023-12-01' },
];

export default function MyPlacesPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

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
          <div className="flex-1 flex items-center gap-4">
             <Button asChild variant="outline" size="sm">
                <Link href="/dashboard">
                    <ChevronLeft className="mr-2 h-4 w-4"/>
                    Volver al Dashboard
                </Link>
            </Button>
            <h1 className="text-xl font-semibold">Mis Negocios</h1>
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
            <Card>
                <CardHeader className='flex-row justify-between items-center'>
                    <div>
                        <CardTitle>Gestiona tus Negocios</CardTitle>
                        <CardDescription>Aquí puedes ver, editar o eliminar los negocios que has publicado.</CardDescription>
                    </div>
                    <Button asChild>
                        <Link href="/dashboard/places/new"><PlusCircle className='mr-2 h-4 w-4' /> Añadir Negocio</Link>
                    </Button>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Nombre</TableHead>
                                <TableHead>Categoría</TableHead>
                                <TableHead>Estado</TableHead>
                                <TableHead>Fecha de Creación</TableHead>
                                <TableHead className="text-right">Acciones</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {userPlaces.map((place) => (
                                <TableRow key={place.id}>
                                    <TableCell className="font-medium">{place.name}</TableCell>
                                    <TableCell>{place.category}</TableCell>
                                    <TableCell>
                                        <Badge variant={place.status === 'Aprobado' ? 'default' : 'secondary'}>{place.status}</Badge>
                                    </TableCell>
                                    <TableCell>{place.createdAt}</TableCell>
                                    <TableCell className="text-right">
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" className="h-8 w-8 p-0">
                                                    <span className="sr-only">Abrir menú</span>
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuItem asChild>
                                                    <Link href="/dashboard/places/new">
                                                        <FilePenLine className="mr-2 h-4 w-4" />
                                                        Editar
                                                    </Link>
                                                </DropdownMenuItem>
                                                <DropdownMenuItem className="text-destructive focus:text-destructive">
                                                    <Trash2 className="mr-2 h-4 w-4" />
                                                    Eliminar
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
