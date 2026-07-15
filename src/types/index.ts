







export interface Location {
  lat: number;
  lng: number;
}

export type PlaceCategory = 'eat' | 'shop' | 'services' | 'visit' | 'go-out';

export interface Review {
  id: string;
  placeId: string;
  userName: string;
  userAvatar?: string;
  rating: number; // 1-5
  comment: string;
  createdAt: string; // Cadena de fecha ISO
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  image?: string; // URL de la imagen para el item del menu
}

export interface Place {
  id:string;
  name: string;
  description: string;
  images: string[]; // Array de URLs de imágenes
  location: Location;
  address: string; 
  category: PlaceCategory;
  contact: {
    phone?: string;
    email?: string;
    website?: string;
  };
  priceRange?: '$' | '$$' | '$$$';
  hours?: {
    [day: string]: string; // ej., "Lun": "9am - 5pm"
  };
  averageRating?: number;
  reviews?: Review[];
  menu?: MenuItem[];
  isFeatured?: boolean;
}

export interface AdminStats {
  totalPlaces: number;
  totalReviews: number;
  totalUsers: number; // Ejemplo, podría no rastrearse directamente
  visitsLast30Days: { date: string; count: number }[];
}

// Tipos para la sección "Eventos"
export type EventCategory = 'music' | 'sports' | 'culture' | 'family' | 'food' | 'workshop' | 'conference' | 'nature' | 'other';

export interface Event {
  id: string;
  name: string;
  description: string;
  images: string[]; // Array de URLs de imágenes para el evento
  date: string; // Cadena de fecha ISO para la fecha del evento
  time?: string; // ej., "7:00 PM - 9:00 PM"
  location: string; // Dirección o nombre del lugar
  locationCoords: Location; // Coordenadas para el mapa
  category: EventCategory;
  price?: string; // ej., "Gratis", "$20.000", "Desde $50.000"
  organizer?: string;
  website?: string; // Enlace a la página del evento o venta de entradas
  isFeatured?: boolean;
  tags?: string[]; // ej., ["concierto", "aire libre", "niños"]
}

// Tipos para la sección "Planes"
export type PlanCategory = 'music' | 'sports' | 'culture' | 'family' | 'food' | 'workshop' | 'conference' | 'nature' | 'other';

export interface Plan {
  id: string;
  name: string;
  description: string;
  images: string[];
  date: string;
  time?: string;
  location: string;
  category: PlanCategory;
  price?: string;
  organizer?: string;
  website?: string;
  isFeatured?: boolean;
  tags?: string[];
}


// Tipos para la sección "Empleos"
export type EmploymentType = 'full-time' | 'part-time' | 'contract' | 'temporary' | 'internship';

export interface Job {
  id: string;
  title: string;
  companyName: string;
  companyLogo?: string;
  location: string;
  description: string;
  employmentType: EmploymentType;
  salaryRange?: string;
  postedDate: string; // ISO date string
  applyUrl?: string;
  skills?: string[];
  isRemote?: boolean;
  isFeatured?: boolean;
}

// Tipos para la sección "Clips" (videos cortos)
export interface Clip {
  id: string;
  videoUrl: string; // URL al video
  thumbnailUrl: string; // URL a una imagen de miniatura
  placeId: string; // ID del negocio asociado
  placeName: string;
  placeAvatar: string;
  placeAddress: string;
  placeCoords: Location;
  description: string;
  likes: number;
  comments: number;
  shares: number;
}
