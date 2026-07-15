
import type { Clip } from '@/types';

// Videos de https://www.pexels.com/
const mockClips: Clip[] = [
  {
    id: 'clip1',
    videoUrl: '/videos/capachos.mp4', 
    thumbnailUrl: '/fondo/fondocapachos.png',
    placeId: '1',
    placeName: 'Discoteca Los Capachos',
    placeAvatar: '/logos/capachoslog.png',
    placeAddress: 'Vía Villavicencio - Acacías ',
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.6478515746217!2d-73.65654302526477!3d4.1109487958627975!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e3e31d7e0500937%3A0xe7f535c28ec5516f!2sLos%20Capachos!5e1!3m2!1ses!2sco!4v1758266722687!5m2!1ses!2sco",
    description: 'La rumba nunca termina en Los Capachos 🎶🔥 Disfruta de 4 ambientes diferentes con música, fiesta y la mejor energía de Villavicencio #LosCapachos #Villavicencio #RumbaSinFronteras',
    likes: 1200,
    comments: 20,
    shares: 19,
  },
  {
    id: 'clip2',
    videoUrl: '/videos/millanerita.mp4',
    thumbnailUrl: '/fondo/fondollanerita.png',
    placeId: '5',
    placeName: 'Mi llanerita',
    placeAvatar: '/logos/millanerita.png',
    placeAddress: 'Barrio centro',
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d344.60604318475816!2d-73.63352583972546!3d4.148784670861935!2m3!1f329.0624999999995!2f1.0766391139651952!3f0!3m2!1i1024!2i768!4f35!3m3!1m2!1s0x8e3e2de654a63819%3A0x49ac77a0125b411b!2sMi%20llanerita%20tradicional!5e1!3m2!1ses!2sco!4v1758265871438!5m2!1ses!2sco",
    description: 'Auténtico sabor llanero 🌾🔥 Ven y vive la tradición en cada bocado. #ComidaLlanera #Villavo',
    likes: 8300,
    comments: 120,
    shares: 45,
  },
  {
    id: 'clip3',
    videoUrl: '/videos/ocarros.mp4',
    thumbnailUrl: '/fondo/fondolosocarros.png',
    placeId: '9',
    placeName: 'Bioparque Los Ocarros',
    placeAvatar: '/logos/losocarros.jpeg',
    placeAddress: 'Vía a Restrepo',
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.2871830662657!2d-73.61151187526438!3d4.186269745787549!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e3e2d0249f0ad3b%3A0x914e8be06c9937d!2sBioparque%20Los%20Ocarros!5e1!3m2!1ses!2sco!4v1758266841028!5m2!1ses!2sco",
    description: 'Descubre la magia del llano en el Bioparque Los Ocarros. Un encuentro único con la naturaleza en Villavicencio.',
    likes: 22000,
    comments: 450,
    shares: 150,
  },
  {
    id: 'clip4',
    videoUrl: '/videos/jhonpan.mp4',
    thumbnailUrl: '/fondo/jhonpan.png',
    placeId: '14',
    placeName: 'Johnpan Panaderia',
    placeAvatar: '/logos/logojhonpan.png',
    placeAddress: 'Barrio La grama',
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3759.1987246195295!2d-73.63311928744336!3d4.117964816613301!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e3e2f024cab350f%3A0x6e61e6b381e9dbdd!2sJohnpan!5e1!3m2!1ses!2sco!4v1758266909687!5m2!1ses!2sco",
    description: 'Calienticos y deliciosos 😍 #Buñuelos #Villavo',
    likes: 5600,
    comments: 95,
    shares: 32,
  },
];

/**
 * Obtiene clips de video de forma asíncrona.
 * @returns Una promesa que se resuelve en un array de objetos Clip.
 */
export async function getClips(): Promise<Clip[]> {
  // Simular retraso de llamada a la API
  await new Promise(resolve => setTimeout(resolve, 700));

  // En una app real, aquí harías una llamada a tu backend/base de datos.
  return mockClips;
}

export async function getClipById(id: string): Promise<Clip | undefined> {
  // Simular retraso de llamada a la API
  await new Promise(resolve => setTimeout(resolve, 300));
  return mockClips.find(c => c.id === id);
}
