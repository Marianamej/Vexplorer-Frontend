

import type { Event, EventCategory } from '@/types';

const mockEvents: Event[] = [
  {
    id: 'event1',
    name: 'Concierto de Joropo al Parque',
    description: 'Disfruta de una noche llena de música llanera tradicional y moderna con artistas locales e invitados especiales. Un evento para toda la familia.',
    images: ['https://picsum.photos/seed/joropoConcert/800/600', 'https://picsum.photos/seed/joropoCrowd/800/600'],
    date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(), // La próxima semana
    time: '7:00 PM - 11:00 PM',
    location: 'Parque Los Fundadores, Villavicencio',
    locationCoords: { lat: 4.1332, lng: -73.6331 },
    category: 'music',
    price: 'Gratis',
    organizer: 'Alcaldía de Villavicencio',
    website: 'https://alcaldiavillavicencio.gov.co/eventos',
    isFeatured: true,
    tags: ['música en vivo', 'folclor', 'familiar'],
  },
  {
    id: 'event2',
    name: 'Festival Gastronómico "Sabores del Llano"',
    description: 'Degusta lo mejor de la cocina llanera e internacional en un solo lugar. Chefs reconocidos, muestras gastronómicas y más.',
    images: ['https://picsum.photos/seed/foodFestival1/800/600', 'https://picsum.photos/seed/foodFestival2/800/600'],
    date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(), // Dentro de dos semanas
    time: '12:00 PM - 8:00 PM (Sábado y Domingo)',
    location: 'Centro de Convenciones José Eustasio Rivera',
    locationCoords: { lat: 4.1483, lng: -73.6401 },
    category: 'food',
    price: 'Entrada libre, consumo variable',
    organizer: 'Cámara de Comercio de Villavicencio',
    tags: ['comida', 'festival', 'cultura'],
  },
  {
    id: 'event3',
    name: 'Taller de Fotografía de Naturaleza',
    description: 'Aprende técnicas de fotografía de paisajes y vida silvestre en los hermosos alrededores de Villavicencio. Dirigido por fotógrafo profesional.',
    images: ['https://picsum.photos/seed/naturePhoto1/800/600', 'https://picsum.photos/seed/naturePhoto2/800/600'],
    date: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000).toISOString(), // Dentro de tres semanas
    time: '9:00 AM - 4:00 PM',
    location: 'Reserva Natural La Esmeralda (Punto de encuentro en Villavicencio)',
    locationCoords: { lat: 4.21, lng: -73.55 },
    category: 'workshop',
    price: '$150.000 COP (incluye transporte y almuerzo)',
    organizer: 'FotoAventura Colombia',
    website: 'https://fotoaventura.co/talleres',
    tags: ['fotografía', 'naturaleza', 'educación'],
  },
  {
    id: 'event4',
    name: 'Torneo Regional de Voleibol Playa',
    description: 'Los mejores equipos de la región compiten en este emocionante torneo de voleibol playa. ¡Ven y apoya a tu favorito!',
    images: ['https://picsum.photos/seed/beachVolley1/800/600', 'https://picsum.photos/seed/beachVolley2/800/600'],
    date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(), // Dentro de 5 días
    time: 'Todo el día (Sábado y Domingo)',
    location: 'Canchas de Arena Parque SIKUANI',
    locationCoords: { lat: 4.1205, lng: -73.6458 },
    category: 'sports',
    price: 'Gratis para espectadores',
    organizer: 'Liga de Voleibol del Meta',
    isFeatured: true,
    tags: ['deporte', 'competencia', 'voleibol'],
  },
  {
    id: 'event5',
    name: 'Ciclo de Cine Colombiano',
    description: 'Disfruta de una selección de películas colombianas aclamadas por la crítica. Entrada libre con cupo limitado.',
    images: ['https://picsum.photos/seed/cineCol1/800/600', 'https://picsum.photos/seed/cineCol2/800/600'],
    date: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(), // Dentro de 10 días (comienza entonces, dura unos días)
    time: 'Funciones a las 6:00 PM y 8:00 PM',
    location: 'Teatro La Vorágine',
    locationCoords: { lat: 4.1458, lng: -73.6361 },
    category: 'culture',
    price: 'Gratis',
    organizer: 'Fundación Cultural del Meta',
    tags: ['cine', 'cultura', 'arte'],
  },
   {
    id: 'event6',
    name: 'Avistamiento de Aves en Humedal Coroncoro',
    description: 'Explora la rica biodiversidad del Humedal Coroncoro en una caminata guiada para observar aves nativas y migratorias.',
    images: ['https://picsum.photos/seed/birdwatching1/800/600', 'https://picsum.photos/seed/birdwatching2/800/600'],
    date: new Date(Date.now() + 12 * 24 * 60 * 60 * 1000).toISOString(),
    time: '6:00 AM - 9:00 AM',
    location: 'Humedal Coroncoro, Villavicencio',
    locationCoords: { lat: 4.1539, lng: -73.6264 },
    category: 'nature',
    price: '$30.000 COP (Incluye guía)',
    organizer: 'Meta Biodiversa Tours',
    website: 'https://metabiodiversa.com/tours',
    tags: ['naturaleza', 'ecoturismo', 'aves'],
  },
];

/**
 * Obtiene eventos de forma asíncrona según los filtros.
 * @returns Una promesa que se resuelve en un array de objetos Event.
 */
export async function getEvents(
  filters?: {
    category?: EventCategory | 'all';
    searchTerm?: string;
    dateRange?: string; // ej., 'hoy', 'esta_semana', 'este_mes', 'todos'
    price?: string; // ej., 'gratis', 'pago', 'todos'
  }
): Promise<Event[]> {
  // Simular retraso de llamada a la API
  await new Promise(resolve => setTimeout(resolve, 500));

  let filteredEvents = mockEvents;

  if (filters) {
    if (filters.category && filters.category !== 'all') {
      filteredEvents = filteredEvents.filter(event => event.category === filters.category);
    }
    if (filters.searchTerm) {
      const term = filters.searchTerm.toLowerCase();
      filteredEvents = filteredEvents.filter(event =>
        event.name.toLowerCase().includes(term) ||
        event.description.toLowerCase().includes(term) ||
        (event.tags && event.tags.some(tag => tag.toLowerCase().includes(term)))
      );
    }
    // TODO: Implementar filtros de dateRange y price de forma más robusta
    if (filters.price) {
      if (filters.price === 'free') {
        filteredEvents = filteredEvents.filter(event => event.price?.toLowerCase() === 'gratis' || event.price?.toLowerCase() === 'entrada libre');
      } else if (filters.price === 'paid') {
         filteredEvents = filteredEvents.filter(event => event.price?.toLowerCase() !== 'gratis' && event.price?.toLowerCase() !== 'entrada libre');
      }
    }
  }


  return filteredEvents.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
}

export async function getEventById(id: string): Promise<Event | undefined> {
  // Simular retraso de llamada a la API
  await new Promise(resolve => setTimeout(resolve, 300));
  return mockEvents.find(p => p.id === id);
}
