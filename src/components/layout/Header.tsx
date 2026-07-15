import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetClose } from '@/components/ui/sheet';
import { Menu, MapPin, Briefcase, Search, Building, UserPlus, LogIn, ChevronDown, Video } from 'lucide-react';
import { Logo } from '@/components/icons/Logo';
import { ModeToggle } from '@/components/mode-toggle';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const navItems = [
  { name: 'Inicio', href: '/' },
  { name: 'Clips', href: '/clips' },
  { name: 'Eventos', href: '/events' },
  { name: 'Tours', href: '/tours' },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto max-w-7xl flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center space-x-2">
          <Logo className="h-8 w-8 text-primary" />
          <span className="font-bold text-lg">Villavo Explorer</span>
        </Link>
        
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center space-x-2">
          <ModeToggle />
          <div className="hidden md:inline-flex">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm">
                  <Building className="mr-2 h-4 w-4" />
                  Publicar
                  <ChevronDown className="ml-1 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>Acceso Empresas</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/auth/signup">
                    <UserPlus className="mr-2 h-4 w-4" />
                    Registrar Negocio/Oferta
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/auth/signin">
                    <LogIn className="mr-2 h-4 w-4" />
                    Iniciar Sesión Empresa
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Abrir menú</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[280px] sm:w-[320px]">
              <div className="p-4">
                <Link href="/" className="flex items-center space-x-2 mb-8">
                  <Logo className="h-7 w-7 text-primary" />
                  <span className="font-semibold text-md">Villavo Explorer</span>
                </Link>
                <nav className="flex flex-col space-y-2">
                  {navItems.map((item) => (
                    <SheetClose asChild key={item.name}>
                       <Link                       
                        href={item.href}
                        className="text-base font-medium transition-colors hover:text-primary py-2 rounded-md hover:bg-muted px-3 block"
                      >
                        {item.name}
                      </Link>
                    </SheetClose>
                  ))}
                   <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" className="w-full justify-start px-3 py-2 text-base font-medium mt-4">
                        <Building className="mr-2 h-4 w-4" />
                        Publicar
                        <ChevronDown className="ml-auto h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-[calc(100vw-2rem-2*1rem)] ml-4 mr-4 sm:w-[calc(320px-2rem)]">
                      <DropdownMenuLabel>Acceso Empresas</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                       <SheetClose asChild>
                        <DropdownMenuItem asChild>
                            <Link href="/auth/signup">
                                <UserPlus className="mr-2 h-4 w-4" />
                                Registrar Negocio/Oferta
                            </Link>
                        </DropdownMenuItem>
                       </SheetClose>
                       <SheetClose asChild>
                        <DropdownMenuItem asChild>
                            <Link href="/auth/signin">
                                <LogIn className="mr-2 h-4 w-4" />
                                Iniciar Sesión Empresa
                            </Link>
                        </DropdownMenuItem>
                        </SheetClose>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
