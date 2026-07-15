
'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Star, MapPin, Phone, Mail, Globe, Send, MessageCircle, Users, Edit3, ThumbsUp, ThumbsDown, Utensils, ShoppingBag, Wrench, ArrowLeft } from 'lucide-react';
import { getPlaceById, addReview } from '@/services/places';
import type { Place, Review, PlaceCategory } from '@/types';
import { Skeleton } from '@/components/ui/skeleton';
import { CategoryIcon } from '@/components/icons/CategoryIcons';
import { useToast } from '@/hooks/use-toast';

// Placeholder for BeerIcon if it's not in lucide-react
const BeerIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M17 11.5V6a2 2 0 0 0-2-2H9a2 2 0 0 0-2 2v5.5a3 3 0 0 0 3 3h1a3 3 0 0 0 3-3zM8 6V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v1"/><path d="M14 18v2a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-2"/></svg>
      );

const categoryDisplayNames: Record<PlaceCategory, string> = {
  'eat': 'Restaurante',
  'shop': 'Tienda',
  'services': 'Servicio',
  'visit': 'Sitio Turístico',
  'go-out': 'Vida Nocturna',
};


const menuSectionTitles: Record<PlaceCategory, string> = {
    'eat': 'Menú',
    'shop': 'Productos Destacados',
    'services': 'Catálogo de Servicios',
    'visit': 'Actividades Principales',
    'go-out': 'Carta de Bebidas'
};

const menuSectionIcons: Record<PlaceCategory, React.ElementType> = {
    'eat': Utensils,
    'shop': ShoppingBag,
    'services': Wrench,
    'visit': MapPin,
    'go-out': BeerIcon,
};


export default function PlaceDetailPage({ params }: { params: { id: string } }) {
  const [place, setPlace] = useState<Place | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [newReviewText, setNewReviewText] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(0);
  const { toast } = useToast();
  const placeId = params.id;

  useEffect(() => {
    if (placeId) {
      setIsLoading(true);
      getPlaceById(placeId as string)
        .then(data => {
          setPlace(data || null);
        })
        .catch(err => console.error("Falló la carga de detalles del lugar", err))
        .finally(() => setIsLoading(false));
    }
  }, [placeId]);

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!place || !newReviewText.trim() || newReviewRating === 0) {
      toast({
        title: "Error",
        description: "Por favor, escribe un comentario y selecciona una calificación.",
        variant: "destructive",
      });
      return;
    }

    try {
      const reviewData = {
        userName: 'Usuario Actual', // Reemplazar con el nombre real del usuario
        userAvatar: 'https://picsum.photos/seed/currentUser/40/40', // Reemplazar con el avatar real del usuario
        rating: newReviewRating,
        comment: newReviewText,
      };
      const savedReview = await addReview(place.id, reviewData);
      setPlace(prevPlace => prevPlace ? {
        ...prevPlace,
        reviews: [savedReview, ...(prevPlace.reviews || [])],
        averageRating: prevPlace.reviews ? 
          (prevPlace.reviews.reduce((sum, r) => sum + r.rating, 0) + savedReview.rating) / (prevPlace.reviews.length + 1)
          : savedReview.rating,
      } : null);
      setNewReviewText('');
      setNewReviewRating(0);
      toast({
        title: "Reseña enviada",
        description: "Gracias por tu opinión.",
      });
    } catch (error) {
      console.error("Falló el envío de la reseña:", error);
      toast({
        title: "Error al enviar reseña",
        description: "Inténtalo de nuevo más tarde.",
        variant: "destructive",
      });
    }
  };
  
  const StarRatingInput = ({ rating, setRating }: { rating: number; setRating: (rating: number) => void }) => (
    <div className="flex space-x-1 mb-2">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`w-6 h-6 cursor-pointer transition-colors ${
            star <= rating ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300 hover:text-yellow-400'
          }`}
          onClick={() => setRating(star)}
        />
      ))}
    </div>
  );


  if (isLoading) {
    return (
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow container mx-auto max-w-7xl py-8 px-4">
          <Skeleton className="h-96 w-full mb-8 rounded-lg" />
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-6">
              <Skeleton className="h-10 w-3/4" />
              <Skeleton className="h-5 w-1/4" />
              <Skeleton className="h-20 w-full" />
              <Skeleton className="h-8 w-1/2" />
              <Skeleton className="h-40 w-full" />
            </div>
            <div className="space-y-6">
              <Skeleton className="h-60 w-full" />
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!place) {
    return (
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow container mx-auto max-w-7xl py-8 text-center px-4">
          <h1 className="text-3xl font-bold mb-4">Lugar no encontrado</h1>
          <p className="text-muted-foreground">Lo sentimos, no pudimos encontrar los detalles para este lugar.</p>
          <Button asChild className="mt-6">
            <a href="/">Volver al inicio</a>
          </Button>
        </main>
        <Footer />
      </div>
    );
  }
  
  const MenuIcon = menuSectionIcons[place.category] || Utensils;


  return (
    <div className="flex flex-col min-h-screen bg-muted/20">
      <Header />
      <main className="flex-grow">
        {/* Galería de Imágenes */}
        <div className="relative h-[300px] md:h-[500px] bg-gradient-to-t from-black/50 to-transparent">
          <Image
            src={`${place.images[0]}?random=${Math.random()}`}
            alt={place.name}
            fill
            style={{objectFit: 'cover'}}
            priority
            data-ai-hint={`${place.category} ${place.name.split(" ")[0]}`}
          />
          <div className="absolute inset-0 bg-black/30"></div>
          <div className="container mx-auto max-w-7xl relative z-10 flex flex-col justify-end h-full pb-8 md:pb-12 px-4">
            <Badge variant="secondary" className="capitalize w-fit mb-2 bg-background/80 text-foreground">
              <CategoryIcon category={place.category} className="w-4 h-4 mr-2" />
              {categoryDisplayNames[place.category]}
            </Badge>
            <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-2 shadow-md">{place.name}</h1>
            <div className="flex items-center space-x-2 text-lg text-yellow-400">
              {place.averageRating && (
                <>
                  {[...Array(Math.floor(place.averageRating))].map((_, i) => (
                    <Star key={`full-${i}`} className="w-5 h-5 fill-current" />
                  ))}
                  {place.averageRating % 1 !== 0 && <Star key="half" className="w-5 h-5 fill-current opacity-50" />} 
                  {[...Array(5 - Math.ceil(place.averageRating))].map((_, i) => (
                    <Star key={`empty-${i}`} className="w-5 h-5 text-white/50" />
                  ))}
                  <span className="text-white text-sm ml-1">({place.averageRating.toFixed(1)} de {place.reviews?.length || 0} reseñas)</span>
                </>
              )}
            </div>
          </div>
        </div>
        
        <div className="container mx-auto max-w-7xl py-8 md:py-12 px-4">
          <div className="mb-6">
            <Button asChild variant="outline" size="sm">
                <Link href="/">
                    <ArrowLeft className="mr-2 h-4 w-4"/>
                    Volver a la lista
                </Link>
            </Button>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Contenido Principal */}
            <div className="md:col-span-2 space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">Descripción</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground/80 leading-relaxed">{place.description}</p>
                </CardContent>
              </Card>
              
               {place.menu && place.menu.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-2xl flex items-center">
                       <MenuIcon className="mr-3 text-primary"/>
                       {menuSectionTitles[place.category] || 'Detalles'}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-8">
                    {place.menu.map(item => (
                       <div key={item.id} className="flex items-start gap-4 group">
                           {item.image && (
                                <div className="relative w-24 h-24 rounded-lg overflow-hidden flex-shrink-0 border shadow-sm group-hover:shadow-md transition-shadow">
                                    <Image src={item.image} alt={item.name} fill style={{objectFit: 'cover'}} data-ai-hint="food dish" />
                                </div>
                           )}
                           <div className="flex-grow">
                               <h4 className="font-bold text-base mb-1">{item.name}</h4>
                               <p className="text-sm text-muted-foreground mb-2 line-clamp-2">{item.description}</p>
                               <p className="font-semibold text-lg text-primary">{item.price}</p>
                           </div>
                       </div>
                    ))}
                  </CardContent>
                </Card>
              )}


              {place.images.length > 1 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-2xl">Galería</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                      {place.images.slice(0,6).map((img, index) => (
                        <div key={index} className="aspect-square relative rounded-lg overflow-hidden shadow-md hover:opacity-90 transition-opacity">
                           <Image src={`${img}?random=${Math.random() * index}`} alt={`${place.name} - imagen ${index + 1}`} fill style={{objectFit: 'cover'}} data-ai-hint="place gallery"/>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Sección de Reseñas */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl flex items-center">
                    <MessageCircle className="mr-3 text-primary"/>
                    Opiniones y Calificaciones ({place.reviews?.length || 0})
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleReviewSubmit} className="mb-6 p-4 border rounded-lg bg-background">
                    <h3 className="text-lg font-semibold mb-2">Deja tu opinión</h3>
                    <StarRatingInput rating={newReviewRating} setRating={setNewReviewRating} />
                    <Textarea
                      placeholder="Escribe tu comentario aquí..."
                      value={newReviewText}
                      onChange={(e) => setNewReviewText(e.target.value)}
                      rows={3}
                      className="mb-3"
                    />
                    <Button type="submit" disabled={!newReviewText.trim() || newReviewRating === 0}>
                      <Send className="mr-2 h-4 w-4" /> Enviar Reseña
                    </Button>
                  </form>
                  <Separator className="my-6" />
                  <div className="space-y-6">
                    {place.reviews && place.reviews.length > 0 ? (
                      place.reviews.map(review => (
                        <div key={review.id} className="flex space-x-4">
                          <Avatar>
                            <AvatarImage src={review.userAvatar || `https://picsum.photos/seed/${review.userName}/40/40`} alt={review.userName} data-ai-hint="user avatar" />
                            <AvatarFallback>{review.userName.substring(0,2).toUpperCase()}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <h4 className="font-semibold">{review.userName}</h4>
                              <span className="text-xs text-muted-foreground">
                                {new Date(review.createdAt).toLocaleDateString('es-CO', { year: 'numeric', month: 'long', day: 'numeric' })}
                              </span>
                            </div>
                            <div className="flex items-center my-1">
                              {[...Array(review.rating)].map((_, i) => (
                                <Star key={`r-full-${i}`} className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                              ))}
                              {[...Array(5 - review.rating)].map((_, i) => (
                                <Star key={`r-empty-${i}`} className="w-4 h-4 text-gray-300" />
                              ))}
                            </div>
                            <p className="text-sm text-foreground/80">{review.comment}</p>
                             <div className="mt-2 flex items-center space-x-4">
                                <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary">
                                  <ThumbsUp className="mr-1.5 h-4 w-4" /> Útil
                                </Button>
                                <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-destructive">
                                  <ThumbsDown className="mr-1.5 h-4 w-4" /> No útil
                                </Button>
                              </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-muted-foreground">Este lugar aún no tiene reseñas. ¡Sé el primero en opinar!</p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Barra lateral con Detalles */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl flex items-center">
                    <MapPin className="mr-3 text-primary" />
                    Ubicación y Contacto
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <h4 className="font-semibold">Dirección</h4>
                    <p className="text-sm text-foreground/80">{place.address}</p>
                  </div>
                   <div className="aspect-video bg-muted rounded-lg overflow-hidden">
                   <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3979.552925131645!2d-73.6565430252648!3d4.1109487958628!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e3e31d7e0500937%3A0xe7f535c28ec5516f!2sLos%20Capachos!5e0!3m2!1ses-419!2sco!4v1758083589734!5m2!1ses-419!2sco"
                      width="100%"
                      height="450"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Mapa de Los Capachos"
                    />

                  </div>
                  {place.contact.phone && (
                    <div className="flex items-center">
                      <Phone className="w-4 h-4 mr-2 text-primary" />
                      <a href={`tel:${place.contact.phone}`} className="text-sm text-primary hover:underline">{place.contact.phone}</a>
                    </div>
                  )}
                  {place.contact.email && (
                    <div className="flex items-center">
                      <Mail className="w-4 h-4 mr-2 text-primary" />
                      <a href={`mailto:${place.contact.email}`} className="text-sm text-primary hover:underline">{place.contact.email}</a>
                    </div>
                  )}
                  {place.contact.website && (
                    <div className="flex items-center">
                      <Globe className="w-4 h-4 mr-2 text-primary" />
                      <a href={place.contact.website} target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline">Sitio Web</a>
                    </div>
                  )}
                </CardContent>
              </Card>
              
              {place.hours && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-xl">Horario</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-1 text-sm text-foreground/80">
                      {Object.entries(place.hours).map(([day, time]) => (
                        <li key={day}><strong>{day}:</strong> {time}</li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

    