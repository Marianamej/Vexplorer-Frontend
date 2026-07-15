
import type { Plan, PlanCategory } from '@/types';

const mockPlans: Plan[] = [
  {
    id: 'plan1',
    name: 'Concierto de Joropo al Parque',
    description: 'Disfruta de una noche llena de música llanera tradicional y moderna con artistas locales e invitados especiales. Un evento para toda la familia.',
    images: ['https://picsum.photos/seed/joropoConcert/800/600', 'https://picsum.photos/seed/joropoCrowd/800/600'],
    date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(), // La próxima semana
    time: '7:00 PM - 11:00 PM',
    location: 'Parque Los Fundadores, Villavicencio',
    category: 'music',
    price: 'Gratis',
    organizer: 'Alcaldía de Villavicencio',
    website: 'https://alcaldiavillavicencio.gov.co/eventos',
    isFeatured: true,
    tags: ['música en vivo', 'folclor', 'familiar'],
  },
  {
    id: 'plan2',
    name: 'Festival Gastronómico "Sabores del Llano"',
    description: 'Degusta lo mejor de la cocina llanera e internacional en un solo lugar. Chefs reconocidos, muestras gastronómicas y más.',
    images: ['https://picsum.photos/seed/foodFestival1/800/600', 'https://picsum.photos/seed/foodFestival2/800/600'],
    date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(), // Dentro de dos semanas
    time: '12:00 PM - 8:00 PM (Sábado y Domingo)',
    location: 'Centro de Convenciones José Eustasio Rivera',
    category: 'food',
    price: 'Entrada libre, consumo variable',
    organizer: 'Cámara de Comercio de Villavicencio',
    tags: ['comida', 'festival', 'cultura'],
  },
  {
    id: 'plan3',
    name: 'Taller de Fotografía de Naturaleza',
    description: 'Aprende técnicas de fotografía de paisajes y vida silvestre en los hermosos alrededores de Villavicencio. Dirigido por fotógrafo profesional.',
    images: ['https://picsum.photos/seed/naturePhoto1/800/600', 'https://picsum.photos/seed/naturePhoto2/800/600'],
    date: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000).toISOString(), // Dentro de tres semanas
    time: '9:00 AM - 4:00 PM',
    location: 'Reserva Natural La Esmeralda (Punto de encuentro en Villavicencio)',
    category: 'workshop',
    price: '$150.000 COP (incluye transporte y almuerzo)',
    organizer: 'FotoAventura Colombia',
    website: 'https://fotoaventura.co/talleres',
    tags: ['fotografía', 'naturaleza', 'educación'],
  },
  {
    id: 'plan4',
    name: 'Torneo Regional de Voleibol Playa',
    description: 'Los mejores equipos de la región compiten en este emocionante torneo de voleibol playa. ¡Ven y apoya a tu favorito!',
    images: ['https://picsum.photos/seed/beachVolley1/800/600', 'https://picsum.photos/seed/beachVolley2/800/600'],
    date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(), // Dentro de 5 días
    time: 'Todo el día (Sábado y Domingo)',
    location: 'Canchas de Arena Parque SIKUANI',
    category: 'sports',
    price: 'Gratis para espectadores',
    organizer: 'Liga de Voleibol del Meta',
    isFeatured: true,
    tags: ['deporte', 'competencia', 'voleibol'],
  },
  {
    id: 'plan5',
    name: 'Ciclo de Cine Colombiano',
    description: 'Disfruta de una selección de películas colombianas aclamadas por la crítica. Entrada libre con cupo limitado.',
    images: ['https://picsum.photos/seed/cineCol1/800/600', 'https://picsum.photos/seed/cineCol2/800/600'],
    date: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(), // Dentro de 10 días (comienza entonces, dura unos días)
    time: 'Funciones a las 6:00 PM y 8:00 PM',
    location: 'Teatro La Vorágine',
    category: 'culture',
    price: 'Gratis',
    organizer: 'Fundación Cultural del Meta',
    tags: ['cine', 'cultura', 'arte'],
  },
   {
    id: 'plan6',
    name: 'Avistamiento de Aves en Humedal Coroncoro',
    description: 'Explora la rica biodiversidad del Humedal Coroncoro en una caminata guiada para observar aves nativas y migratorias.',
    images: ['https://picsum.photos/seed/birdwatching1/800/600', 'https://picsum.photos/seed/birdwatching2/800/600'],
    date: new Date(Date.now() + 12 * 24 * 60 * 60 * 1000).toISOString(),
    time: '6:00 AM - 9:00 AM',
    location: 'Humedal Coroncoro, Villavicencio',
    category: 'nature',
    price: '$30.000 COP (Incluye guía)',
    organizer: 'Meta Biodiversa Tours',
    website: 'https://metabiodiversa.com/tours',
    tags: ['naturaleza', 'ecoturismo', 'aves'],
  },
];

/**
 * Obtiene planes de forma asíncrona según los filtros.
 * @returns Una promesa que se resuelve en un array de objetos Plan.
 */
export async function getPlans(
  filters?: {
    category?: PlanCategory | 'all';
    searchTerm?: string;
    dateRange?: string; // ej., 'hoy', 'esta_semana', 'este_mes', 'todos'
    price?: string; // ej., 'gratis', 'pago', 'todos'
  }
): Promise<Plan[]> {
  // Simular retraso de llamada a la API
  await new Promise(resolve => setTimeout(resolve, 500));

  let filteredPlans = mockPlans;

  if (filters) {
    if (filters.category && filters.category !== 'all') {
      filteredPlans = filteredPlans.filter(plan => plan.category === filters.category);
    }
    if (filters.searchTerm) {
      const term = filters.searchTerm.toLowerCase();
      filteredPlans = filteredPlans.filter(plan =>
        plan.name.toLowerCase().includes(term) ||
        plan.description.toLowerCase().includes(term) ||
        (plan.tags && plan.tags.some(tag => tag.toLowerCase().includes(term)))
      );
    }
    // TODO: Implementar filtros de dateRange y price de forma más robusta
    if (filters.price) {
      if (filters.price === 'free') {
        filteredPlans = filteredPlans.filter(plan => plan.price?.toLowerCase() === 'gratis' || plan.price?.toLowerCase() === 'entrada libre');
      } else if (filters.price === 'paid') {
         filteredPlans = filteredPlans.filter(plan => plan.price?.toLowerCase() !== 'gratis' && plan.price?.toLowerCase() !== 'entrada libre');
      }
    }
  }


  return filteredPlans.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
}

export async function getPlanById(id: string): Promise<Plan | undefined> {
  // Simular retraso de llamada a la API
  await new Promise(resolve => setTimeout(resolve, 300));
  return mockPlans.find(p => p.id === id);
}
