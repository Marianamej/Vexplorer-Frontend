import Link from 'next/link';
import { Facebook, Instagram, Twitter, Youtube, Video } from 'lucide-react';
import { Logo } from '@/components/icons/Logo';

export function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto max-w-7xl px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <Logo className="h-8 w-8 text-primary" />
              <span className="font-bold text-xl">Villavo Explorer</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Descubre lo mejor de Villavicencio. Tu guía urbana interactiva.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Enlaces Rápidos</h3>
            <ul className="space-y-2">
              <li><Link href="/#explore" className="text-sm hover:text-primary transition-colors">Tiendas y Servicios</Link></li>
              <li><Link href="/clips" className="text-sm hover:text-primary transition-colors flex items-center"><Video className="w-4 h-4 mr-2" />Clips</Link></li>
              <li><Link href="/events" className="text-sm hover:text-primary transition-colors">Eventos</Link></li>
              <li><Link href="/tours" className="text-sm hover:text-primary transition-colors">Tours</Link></li>
              <li><Link href="/jobs" className="text-sm hover:text-primary transition-colors">Empleos</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Síguenos</h3>
            <div className="flex space-x-4">
              <Link href="#" aria-label="Facebook" className="text-muted-foreground hover:text-primary transition-colors"><Facebook size={20} /></Link>
              <Link href="#" aria-label="Instagram" className="text-muted-foreground hover:text-primary transition-colors"><Instagram size={20} /></Link>
              <Link href="#" aria-label="Twitter" className="text-muted-foreground hover:text-primary transition-colors"><Twitter size={20} /></Link>
              <Link href="#" aria-label="YouTube" className="text-muted-foreground hover:text-primary transition-colors"><Youtube size={20} /></Link>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {currentYear} Villavo Explorer. Todos los derechos reservados.</p>
          <p>Desarrollado con ❤️ en Villavicencio.</p>
        </div>
      </div>
    </footer>
  );
}
