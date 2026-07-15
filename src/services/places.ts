
import type { Place, Review, PlaceCategory, MenuItem } from '@/types';

// REVIEWS
const mockReviews: Review[] = [
  // Restaurante El Llanerazo (1)
  { id: 'review1', placeId: '1', userName: 'Carlos V.', userAvatar: 'https://picsum.photos/seed/user1/40/40', rating: 5, comment: '¡Excelente comida y ambiente! La mamona es espectacular. Totalmente recomendado.', createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString() },
  { id: 'review2', placeId: '1', userName: 'Ana P.', userAvatar: 'https://picsum.photos/seed/user2/40/40', rating: 4, comment: 'Buen lugar, aunque un poco ruidoso los fines de semana. La comida deliciosa.', createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString() },
  { id: 'review19', placeId: '1', userName: 'Jorge L.', userAvatar: 'https://picsum.photos/seed/user19/40/40', rating: 5, comment: 'La mejor comida llanera de Villavo. Servicio rápido y amable.', createdAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString() },

  // Café Aroma del Llano (5)
  { id: 'review6', placeId: '5', userName: 'Laura G.', userAvatar: 'https://picsum.photos/seed/user6/40/40', rating: 5, comment: 'El mejor café de especialidad que he probado. El lugar es muy tranquilo.', createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString() },
  { id: 'review7', placeId: '5', userName: 'Mateo R.', userAvatar: 'https://picsum.photos/seed/user7/40/40', rating: 4, comment: 'Las tortas son deliciosas, pero el lugar es un poco pequeño.', createdAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString() },
  
  // Ferretería El Martillo (6)
  { id: 'review8', placeId: '6', userName: 'Ricardo J.', userAvatar: 'https://picsum.photos/seed/user8/40/40', rating: 5, comment: 'Siempre encuentro lo que necesito y la atención es de primera.', createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString() },
  { id: 'review9', placeId: '6', userName: 'Lucia M.', userAvatar: 'https://picsum.photos/seed/user9/40/40', rating: 4, comment: 'Buenos precios, aunque a veces hay que hacer fila.', createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString() },

  // Mundo Mascota (7)
  { id: 'review10', placeId: '7', userName: 'Diana V.', userAvatar: 'https://picsum.photos/seed/user10/40/40', rating: 5, comment: 'Consienten a mi perro cada vez que vamos. Gran variedad de productos.', createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString() },
  
  // AutoFix Taller Express (8)
  { id: 'review11', placeId: '8', userName: 'Andrés C.', userAvatar: 'https://picsum.photos/seed/user11/40/40', rating: 5, comment: 'Servicio rápido, honesto y a buen precio. Mi taller de confianza.', createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString() },

  // Moda Urbana Boutique (9)
  { id: 'review12', placeId: '9', userName: 'Valentina F.', userAvatar: 'https://picsum.photos/seed/user12/40/40', rating: 5, comment: 'Ropa increíble y única. ¡Siempre encuentro algo que me encanta!', createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString() },

  // Sushi Time (11)
  { id: 'review13', placeId: '11', userName: 'Isabella N.', userAvatar: 'https://picsum.photos/seed/user13/40/40', rating: 5, comment: 'El mejor sushi de la ciudad, sin duda. El rollo Dragón es una obra de arte.', createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString() },
  { id: 'review14', placeId: '11', userName: 'Santiago P.', userAvatar: 'https://picsum.photos/seed/user14/40/40', rating: 4, comment: 'Muy fresco y sabroso, aunque el lugar es algo pequeño y se llena rápido.', createdAt: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000).toISOString() },
  
  // The Burger Hub (12)
  { id: 'review15', placeId: '12', userName: 'Daniela G.', userAvatar: 'https://picsum.photos/seed/user15/40/40', rating: 5, comment: '¡Las mejores hamburguesas que he comido! La de pollo crispy es de otro mundo.', createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString() },
  
  // Librería El Saber (13)
  { id: 'review16', placeId: '13', userName: 'Juan C.', userAvatar: 'https://picsum.photos/seed/user16/40/40', rating: 5, comment: 'Un lugar mágico, siempre encuentro joyas literarias. La atención es excelente.', createdAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString() },

  // Ciclo-Aventura (14)
  { id: 'review17', placeId: '14', userName: 'Miguel A.', userAvatar: 'https://picsum.photos/seed/user17/40/40', rating: 5, comment: 'Me ayudaron a armar la bicicleta de mis sueños. El mejor taller de la ciudad.', createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString() },
  
  // Clínica Veterinaria San Francisco (15)
  { id: 'review18', placeId: '15', userName: 'Camila Z.', userAvatar: 'https://picsum.photos/seed/user18/40/40', rating: 5, comment: 'Salvaron a mi gatito. Eternamente agradecida con el profesionalismo del equipo.', createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString() },
];


// MENUS & PRODUCTS
const mockMenuItems: MenuItem[] = [
    { id: 'm1', name: 'Mamona a la Llanera', description: 'Nuestra especialidad. Tierna carne de ternera asada lentamente a la brasa.', price: '$35.000', image: 'https://picsum.photos/seed/mamona/200/200' },
    { id: 'm2', name: 'Sancocho de Gallina', description: 'Sopa tradicional con gallina criolla, yuca, plátano y mazorca.', price: '$25.000', image: 'https://picsum.photos/seed/sancocho/200/200' },
    { id: 'm3', name: 'Mojarra Frita', description: 'Acompañada de arroz con coco, patacón y ensalada fresca.', price: '$30.000', image: 'https://picsum.photos/seed/mojarra/200/200' },
    { id: 'm4', name: 'Carne a la Perra', description: 'Carne de res sudada y envuelta en su propia piel, un plato tradicional único.', price: '$32.000', image: 'https://picsum.photos/seed/carnePerra/200/200' },
];

const mockShopItems: MenuItem[] = [
    { id: 's1', name: 'Collar de Cuero para Perro', description: 'Resistente y elegante, disponible en varios tamaños y colores.', price: '$45.000', image: 'https://picsum.photos/seed/dogCollar/200/200' },
    { id: 's2', name: 'Juguete Interactivo para Gato', description: 'Mantiene a tu gato entretenido y activo durante horas.', price: '$25.000', image: 'https://picsum.photos/seed/catToy/200/200' },
    { id: 's3', name: 'Alimento Premium para Cachorros', description: 'Fórmula especializada para el crecimiento y desarrollo saludable de tu cachorro.', price: '$80.000 (3kg)', image: 'https://picsum.photos/seed/puppyFood/200/200' },
    { id: 's4', name: 'Cama Acolchada Antiestrés', description: 'Proporciona un descanso profundo y reparador para perros y gatos.', price: '$120.000', image: 'https://picsum.photos/seed/petBed/200/200' },
];

const mockServiceItems: MenuItem[] = [
    { id: 'sv1', name: 'Cambio de Aceite y Filtro', description: 'Servicio completo con aceite sintético y revisión de niveles.', price: '$120.000', image: 'https://picsum.photos/seed/oilChange/200/200' },
    { id: 'sv2', name: 'Alineación y Balanceo', description: 'Ajuste computarizado para un manejo seguro y uniforme.', price: '$80.000', image: 'https://picsum.photos/seed/tireAlignment/200/200' },
    { id: 'sv3', name: 'Diagnóstico con Escáner', description: 'Detectamos y solucionamos fallas electrónicas en tu vehículo.', price: '$60.000', image: 'https://picsum.photos/seed/carScan/200/200' },
    { id: 'sv4', name: 'Revisión de Frenos', description: 'Inspección y ajuste completo del sistema de frenado.', price: '$90.000', image: 'https://picsum.photos/seed/brakes/200/200' },
];

const mockCafeMenu: MenuItem[] = [
    { id: 'c1', name: 'Capuchino', description: 'Espresso, leche vaporizada y espuma de leche. Decorado con canela.', price: '$7.500', image: 'https://picsum.photos/seed/cappuccino/200/200' },
    { id: 'c2', name: 'Torta de Chocolate', description: 'Húmeda y esponjosa, cubierta con ganache de chocolate semi-amargo.', price: '$9.000', image: 'https://picsum.photos/seed/chocolateCake/200/200' },
    { id: 'c3', name: 'Jugo de Maracuyá', description: 'Fresco y natural, endulzado a tu gusto.', price: '$6.000', image: 'https://picsum.photos/seed/passionFruitJuice/200/200' },
    { id: 'c4', name: 'Café Americano', description: 'Café espresso diluido con agua caliente, suave y aromático.', price: '$5.000', image: 'https://picsum.photos/seed/americano/200/200' },
];

const mockBoutiqueItems: MenuItem[] = [
    { id: 'b1', name: 'Vestido Floral de Verano', description: 'Ligero y fresco, perfecto para el clima de Villavicencio.', price: '$120.000', image: 'https://picsum.photos/seed/summerDress/200/200' },
    { id: 'b2', name: 'Camisa de Lino para Hombre', description: 'Elegante y transpirable, ideal para ocasiones casuales y formales.', price: '$150.000', image: 'https://picsum.photos/seed/linenShirt/200/200' },
    { id: 'b3', name: 'Sombrero de Paja Toquilla', description: 'Hecho a mano, el accesorio perfecto para protegerte del sol con estilo.', price: '$95.000', image: 'https://picsum.photos/seed/strawHat/200/200' },
    { id: 'b4', name: 'Gafas de Sol Polarizadas', description: 'Protección UV400 y diseño moderno.', price: '$180.000', image: 'https://picsum.photos/seed/sunglasses/200/200' },
];

const mockHardwareItems: MenuItem[] = [
    { id: 'h1', name: 'Taladro Percutor Inalámbrico', description: 'Potente y versátil, incluye batería de 20V y cargador.', price: '$250.000', image: 'https://picsum.photos/seed/drill/200/200' },
    { id: 'h2', name: 'Juego de Destornilladores (10 piezas)', description: 'Con puntas magnéticas y mango ergonómico para mayor comodidad.', price: '$65.000', image: 'https://picsum.photos/seed/screwdrivers/200/200' },
    { id: 'h3', name: 'Pintura Vinílica (Galón)', description: 'Excelente cubrimiento y durabilidad, disponible en más de 100 colores.', price: '$45.000', image: 'https://picsum.photos/seed/paintCan/200/200' },
    { id: 'h4', name: 'Caja de Herramientas Metálica', description: 'Resistente y espaciosa para organizar todas tus herramientas.', price: '$130.000', image: 'https://picsum.photos/seed/toolbox/200/200' },
];

const mockSushiMenu: MenuItem[] = [
    { id: 'su1', name: 'Rollo Dragón', description: 'Relleno de langostino tempura y aguacate, cubierto con finas láminas de pescado y salsa de anguila.', price: '$28.000', image: 'https://picsum.photos/seed/dragonRoll/200/200' },
    { id: 'su2', name: 'Nigiri de Salmón', description: 'Corte fresco de salmón sobre una base de arroz de sushi sazonado.', price: '$12.000 (2 pzs)', image: 'https://picsum.photos/seed/salmonNigiri/200/200' },
    { id: 'su3', name: 'Ramen Tonkotsu', description: 'Caldo de cerdo cremoso, fideos, chashu, huevo marinado y vegetales frescos.', price: '$32.000', image: 'https://picsum.photos/seed/tonkotsuRamen/200/200' },
    { id: 'su4', name: 'Gyozas de Cerdo', description: 'Empanaditas japonesas rellenas de cerdo y vegetales, selladas a la plancha.', price: '$18.000 (5 pzs)', image: 'https://picsum.photos/seed/gyozas/200/200' },
];

const mockBurgerMenu: MenuItem[] = [
    { id: 'bu1', name: 'Hamburguesa Clásica', description: '150g de carne de res, queso americano, lechuga, tomate y salsa de la casa.', price: '$22.000', image: 'https://picsum.photos/seed/classicBurger/200/200' },
    { id: 'bu2', name: 'Hamburguesa de Pollo Crispy', description: 'Pechuga de pollo apanada, ensalada de col y mayonesa picante.', price: '$25.000', image: 'https://picsum.photos/seed/chickenBurger/200/200' },
    { id: 'bu3', name: 'Papas a la Francesa con Tocineta y Queso', description: 'Una porción generosa para compartir.', price: '$15.000', image: 'https://picsum.photos/seed/baconCheeseFries/200/200' },
    { id: 'bu4', name: 'Malteada de Oreo', description: 'Cremosa y espesa, el complemento perfecto para tu hamburguesa.', price: '$12.000', image: 'https://picsum.photos/seed/oreoShake/200/200' },
];

const mockBookstoreItems: MenuItem[] = [
    { id: 'bk1', name: 'Cien Años de Soledad', description: 'La obra maestra de Gabriel García Márquez. Edición de tapa dura.', price: '$55.000', image: 'https://picsum.photos/seed/cienaños/200/200' },
    { id: 'bk2', name: 'La Vorágine', description: 'La novela clásica de José Eustasio Rivera que explora la selva amazónica.', price: '$40.000', image: 'https://picsum.photos/seed/voragine/200/200' },
    { id: 'bk3', name: 'Agendas y Cuadernos', description: 'Diseños únicos para organizar tus ideas y proyectos.', price: 'Desde $30.000', image: 'https://picsum.photos/seed/notebooks/200/200' },
    { id: 'bk4', name: 'El realismo mágico en la literatura', description: 'Un ensayo profundo sobre el género que definió una era en Latinoamérica.', price: '$48.000', image: 'https://picsum.photos/seed/magicRealism/200/200' },
];

const mockBikeShopItems: MenuItem[] = [
    { id: 'bs1', name: 'Bicicleta de Montaña Rin 29', description: 'Marco de aluminio, 21 velocidades Shimano y frenos de disco.', price: '$1.200.000', image: 'https://picsum.photos/seed/mtb/200/200' },
    { id: 'bs2', name: 'Casco de Ciclismo', description: 'Diseño aerodinámico con ventilación y ajuste de precisión.', price: '$150.000', image: 'https://picsum.photos/seed/bikeHelmet/200/200' },
    { id: 'bs3', name: 'Mantenimiento General', description: 'Incluye lubricación, ajuste de cambios y frenos, y limpieza.', price: '$70.000', image: 'https://picsum.photos/seed/bikeMechanic/200/200' },
    { id: 'bs4', name: 'Guantes de Ciclismo con Gel', description: 'Protección y comodidad para tus manos en largas rodadas.', price: '$60.000', image: 'https://picsum.photos/seed/bikeGloves/200/200' },
];

const mockVetServices: MenuItem[] = [
    { id: 'v1', name: 'Consulta General', description: 'Revisión completa del estado de salud de tu mascota.', price: '$50.000', image: 'https://picsum.photos/seed/vetConsult/200/200' },
    { id: 'v2', name: 'Plan de Vacunación Anual', description: 'Protege a tu compañero con todas las vacunas necesarias.', price: '$180.000', image: 'https://picsum.photos/seed/vetVaccine/200/200' },
    { id: 'v3', name: 'Profilaxis Dental', description: 'Limpieza dental profunda para prevenir enfermedades bucales.', price: '$120.000', image: 'https://picsum.photos/seed/dogTeeth/200/200' },
    { id: 'v4', name: 'Servicio de Guardería', description: 'Cuidado profesional para tu mascota mientras viajas.', price: '$40.000/día', image: 'https://picsum.photos/seed/dogDaycare/200/200' },
];

const mockSpaServices: MenuItem[] = [
    { id: 'sp1', name: 'Masaje Relajante', description: 'Sesión de 60 minutos para liberar el estrés y la tensión muscular.', price: '$90.000', image: 'https://picsum.photos/seed/massage/200/200' },
    { id: 'sp2', name: 'Limpieza Facial Profunda', description: 'Exfoliación, extracción y mascarilla para una piel radiante.', price: '$110.000', image: 'https://picsum.photos/seed/facial/200/200' },
    { id: 'sp3', name: 'Manicura y Pedicura', description: 'Cuidado completo para tus manos y pies con esmaltado tradicional o semipermanente.', price: '$60.000', image: 'https://picsum.photos/seed/manicure/200/200' },
    { id: 'sp4', name: 'Ritual de Chocolaterapia', description: 'Exfoliación y envoltura corporal con cacao puro para hidratar la piel.', price: '$150.000', image: 'https://picsum.photos/seed/chocolateTherapy/200/200' },
];

const mockGymServices: MenuItem[] = [
    { id: 'gy1', name: 'Membresía Mensual', description: 'Acceso ilimitado a todas las zonas del gimnasio y clases grupales.', price: '$100.000', image: 'https://picsum.photos/seed/gymDumbbells/200/200' },
    { id: 'gy2', name: 'Entrenamiento Personalizado', description: 'Sesión de 1 hora con un entrenador certificado para alcanzar tus metas.', price: '$70.000', image: 'https://picsum.photos/seed/personalTrainer/200/200' },
    { id: 'gy3', name: 'Clase de Yoga', description: 'Clase de Vinyasa Yoga para todos los niveles.', price: '$25.000 (clase suelta)', image: 'https://picsum.photos/seed/yogaClass/200/200' },
    { id: 'gy4', name: 'Valoración Nutricional', description: 'Plan de alimentación personalizado creado por un nutricionista deportivo.', price: '$80.000', image: 'https://picsum.photos/seed/nutritionist/200/200' },
];

const mockLaundryServices: MenuItem[] = [
    { id: 'la1', name: 'Lavado por Kilo', description: 'Lavado y secado de tu ropa. Mínimo 5kg.', price: '$5.000/kg', image: 'https://picsum.photos/seed/laundryBags/200/200' },
    { id: 'la2', name: 'Lavado de Edredón', description: 'Servicio especializado para edredones y cobijas de cualquier tamaño.', price: '$25.000', image: 'https://picsum.photos/seed/duvet/200/200' },
    { id: 'la3', name: 'Planchado por Docena', description: 'Deja tus camisas y pantalones impecables.', price: '$30.000', image: 'https://picsum.photos/seed/ironing/200/200' },
    { id: 'la4', name: 'Lavado en Seco de Traje', description: 'Tratamiento delicado para tus trajes y prendas formales.', price: '$40.000', image: 'https://picsum.photos/seed/dryCleaning/200/200' },
];


const mockPlaces: Place[] = [
  {
    id: '1',
    name: 'Restaurante El Llanerazo',
    description: 'Auténtica comida llanera con música en vivo. Disfruta de la mamona y el sancocho de gallina en un ambiente tradicional.',
    images: ['https://picsum.photos/seed/restaurant1/800/600', 'https://picsum.photos/seed/restaurant2/800/600', 'https://picsum.photos/seed/restaurant3/800/600'],
    location: { lat: 4.1415, lng: -73.6300 },
    address: 'Calle 40 #25-10, Barrio Centro, Villavicencio',
    category: 'eat',
    contact: { phone: '3001234567', email: 'info@llanerazo.com', website: 'www.llanerazo.com' },
    priceRange: '$$',
    hours: { 'Lunes-Domingo': '12pm - 10pm' },
    averageRating: 4.7,
    reviews: mockReviews.filter(r => r.placeId === '1'),
    menu: mockMenuItems,
    isFeatured: true,
  },
  {
    id: '5',
    name: 'Café Aroma del Llano',
    description: 'Un acogedor café para disfrutar de bebidas calientes, postres y un ambiente tranquilo para conversar o trabajar.',
    images: ['https://picsum.photos/seed/cafe1/800/600', 'https://picsum.photos/seed/cafe2/800/600'],
    location: { lat: 4.1450, lng: -73.6320 },
    address: 'Calle 38 #28-15, Barrio Siete de Agosto, Villavicencio',
    category: 'eat',
    contact: { phone: '3112233445', email: 'contacto@aromadelllano.co' },
    priceRange: '$',
    hours: { 'Lunes-Sábado': '8am - 8pm' },
    averageRating: 4.5,
    reviews: mockReviews.filter(r => r.placeId === '5'),
    menu: mockCafeMenu,
  },
  {
    id: '6',
    name: 'Ferretería El Martillo',
    description: 'Todo lo que necesitas para tus proyectos de construcción y remodelación. Asesoría experta y los mejores precios.',
    images: ['https://picsum.photos/seed/ferreteria1/800/600'],
    location: { lat: 4.1350, lng: -73.6380 },
    address: 'Avenida del Llano #12-34, Villavicencio',
    category: 'shop',
    contact: { phone: '3151234567' },
    priceRange: '$$',
    hours: { 'Lunes-Sábado': '7am - 6pm' },
    averageRating: 4.7,
    reviews: mockReviews.filter(r => r.placeId === '6'),
    isFeatured: true,
    menu: mockHardwareItems,
  },
  {
    id: '7',
    name: 'Mundo Mascota',
    description: 'La tienda favorita de tu mejor amigo. Encuentra todo lo que necesitas para el cuidado y la felicidad de tu mascota: alimentos, juguetes, accesorios y más.',
    images: ['https://picsum.photos/seed/petshop1/800/600', 'https://picsum.photos/seed/petshop2/800/600'],
    location: { lat: 4.1485, lng: -73.6395 },
    address: 'Carrera 30 #45-12, Barrio La Esperanza, Villavicencio',
    category: 'shop',
    contact: { phone: '3127654321', email: 'ventas@mundomascota.co' },
    priceRange: '$$',
    hours: { 'Lunes-Sábado': '9am - 7pm', 'Domingo': '10am - 4pm' },
    averageRating: 5.0,
    reviews: mockReviews.filter(r => r.placeId === '7'),
    menu: mockShopItems,
    isFeatured: false,
  },
  {
    id: '8',
    name: 'AutoFix Taller Express',
    description: 'Servicio de mecánica rápida para tu vehículo. Cambios de aceite, frenos y diagnósticos generales con la mejor tecnología.',
    images: ['https://picsum.photos/seed/autofix1/800/600', 'https://picsum.photos/seed/autofix2/800/600'],
    location: { lat: 4.1390, lng: -73.6250 },
    address: 'Anillo Vial, Frente a la Hyundai, Villavicencio',
    category: 'services',
    contact: { phone: '3145556677' },
    priceRange: '$$',
    hours: { 'Lunes-Viernes': '8am - 6pm', 'Sábado': '8am - 2pm' },
    averageRating: 5.0,
    reviews: mockReviews.filter(r => r.placeId === '8'),
    menu: mockServiceItems,
  },
  {
    id: '9',
    name: 'Moda Urbana Boutique',
    description: 'Las últimas tendencias en moda urbana y juvenil. Ropa, calzado y accesorios de marcas nacionales e importadas.',
    images: ['https://picsum.photos/seed/boutique1/800/600', 'https://picsum.photos/seed/boutique2/800/600'],
    location: { lat: 4.1522, lng: -73.6401 },
    address: 'Calle 35 # 29-40, Barrio San Isidro, Villavicencio',
    category: 'shop',
    contact: { website: 'www.modaurbanavillavo.com' },
    priceRange: '$$$',
    hours: { 'Lunes-Sábado': '10am - 8pm' },
    averageRating: 5.0,
    reviews: mockReviews.filter(r => r.placeId === '9'),
    menu: mockBoutiqueItems,
  },
  {
    id: '11',
    name: 'Sushi Time',
    description: 'Una experiencia culinaria japonesa en el corazón de Villavicencio. Rolls frescos, ramen y más.',
    images: ['https://picsum.photos/seed/sushi1/800/600', 'https://picsum.photos/seed/sushi2/800/600'],
    location: { lat: 4.1525, lng: -73.6368 },
    address: 'Carrera 38 # 34-10, La Grama, Villavicencio',
    category: 'eat',
    contact: { phone: '3105551212', website: 'www.sushitime.com' },
    priceRange: '$$$',
    hours: { 'Martes-Domingo': '12pm - 3pm, 6pm - 10pm' },
    averageRating: 4.5,
    reviews: mockReviews.filter(r => r.placeId === '11'),
    menu: mockSushiMenu,
  },
  {
    id: '12',
    name: 'The Burger Hub',
    description: 'Hamburguesas artesanales con ingredientes frescos y combinaciones únicas. ¡No te pierdas nuestras malteadas!',
    images: ['https://picsum.photos/seed/burger1/800/600', 'https://picsum.photos/seed/burger2/800/600'],
    location: { lat: 4.1480, lng: -73.6420 },
    address: 'Calle 8 # 39-21, Siete de Agosto, Villavicencio',
    category: 'eat',
    contact: { phone: '3187654321', email: 'contacto@theburgerhub.co' },
    priceRange: '$$',
    hours: { 'Miércoles-Lunes': '4pm - 11pm' },
    averageRating: 5.0,
    reviews: mockReviews.filter(r => r.placeId === '12'),
    menu: mockBurgerMenu,
  },
  {
    id: '13',
    name: 'Librería El Saber',
    description: 'Un refugio para los amantes de la lectura. Amplia selección de literatura, textos académicos y papelería.',
    images: ['https://picsum.photos/seed/bookstore1/800/600', 'https://picsum.photos/seed/bookstore2/800/600'],
    location: { lat: 4.1432, lng: -73.6315 },
    address: 'Calle 39 # 31-15, Centro, Villavicencio',
    category: 'shop',
    contact: { phone: '3219876543' },
    priceRange: '$$',
    hours: { 'Lunes-Sábado': '9am - 7pm' },
    averageRating: 5.0,
    reviews: mockReviews.filter(r => r.placeId === '13'),
    menu: mockBookstoreItems,
  },
  {
    id: '14',
    name: 'Ciclo-Aventura',
    description: 'Venta y reparación de bicicletas de todas las gamas. Organizan salidas grupales los fines de semana.',
    images: ['https://picsum.photos/seed/bikeshop1/800/600', 'https://picsum.photos/seed/bikeshop2/800/600'],
    location: { lat: 4.1378, lng: -73.6455 },
    address: 'Avenida Catama # 25-02, Villavicencio',
    category: 'shop',
    contact: { phone: '3132345678', website: 'www.cicloaventura.com' },
    priceRange: '$$$',
    hours: { 'Lunes-Sábado': '8am - 6:30pm' },
    averageRating: 5.0,
    reviews: mockReviews.filter(r => r.placeId === '14'),
    menu: mockBikeShopItems,
  },
  {
    id: '15',
    name: 'Clínica Veterinaria San Francisco',
    description: 'Atención médica integral para tus mascotas. Urgencias 24 horas, cirugía y laboratorio clínico.',
    images: ['https://picsum.photos/seed/vetclinic1/800/600', 'https://picsum.photos/seed/vetclinic2/800/600'],
    location: { lat: 4.1299, lng: -73.6389 },
    address: 'Carrera 42 # 15-50, Barzal, Villavicencio',
    category: 'services',
    contact: { phone: '3501112233' },
    priceRange: '$$$',
    hours: { '24 Horas': 'Atención de Urgencias' },
    averageRating: 5.0,
    reviews: mockReviews.filter(r => r.placeId === '15'),
    menu: mockVetServices,
  },
  {
    id: '16',
    name: 'Serenidad Spa',
    description: 'Un oasis de relajación en la ciudad. Ofrecemos masajes, tratamientos faciales y corporales, y zonas húmedas.',
    images: ['https://picsum.photos/seed/spa1/800/600', 'https://picsum.photos/seed/spa2/800/600'],
    location: { lat: 4.1555, lng: -73.6411 },
    address: 'Calle 33a # 40-11, Primavera, Villavicencio',
    category: 'services',
    contact: { phone: '3178889900', website: 'www.serenidadspa.co' },
    priceRange: '$$$',
    hours: { 'Lunes-Sábado': '9am - 7pm' },
    averageRating: 4.8,
    reviews: [],
    menu: mockSpaServices,
  },
  {
    id: '17',
    name: 'BodyFit Gym',
    description: 'Gimnasio con equipos de última tecnología, clases grupales y entrenadores personalizados para ayudarte a cumplir tus objetivos.',
    images: ['https://picsum.photos/seed/gym1/800/600', 'https://picsum.photos/seed/gym2/800/600'],
    location: { lat: 4.1499, lng: -73.6301 },
    address: 'Carrera 22 # 37-19, Siete de Agosto, Villavicencio',
    category: 'services',
    contact: { phone: '3167778899' },
    priceRange: '$$',
    hours: { 'Lunes-Viernes': '5am - 10pm', 'Sábado': '7am - 5pm' },
    averageRating: 4.5,
    reviews: [],
    menu: mockGymServices,
  },
  {
    id: '18',
    name: 'Lavandería LavaRápido',
    description: 'Servicio de lavado en seco y por libras. Cuidamos tus prendas con productos de alta calidad.',
    images: ['https://picsum.photos/seed/laundry1/800/600', 'https://picsum.photos/seed/laundry2/800/600'],
    location: { lat: 4.1420, lng: -73.6425 },
    address: 'Calle 15 # 42-30, Buque, Villavicencio',
    category: 'services',
    contact: { phone: '3123456789' },
    priceRange: '$',
    hours: { 'Lunes-Sábado': '8am - 6pm' },
    averageRating: 4.7,
    reviews: [],
    menu: mockLaundryServices,
  },
  {
    id: '2',
    name: 'Parque Las Malocas',
    description: 'Un espacio cultural y recreativo que resalta las tradiciones llaneras. Ideal para familias y amantes de la naturaleza.',
    images: ['https://picsum.photos/seed/park1/800/600', 'https://picsum.photos/seed/park2/800/600'],
    location: { lat: 4.0987, lng: -73.6012 },
    address: 'Km 3 Vía Apiay, Villavicencio',
    category: 'visit',
    contact: { phone: '3109876543' },
    priceRange: '$',
    hours: { 'Martes-Domingo': '9am - 5pm' },
    averageRating: 4.0,
    reviews: [],
    isFeatured: true,
  },
  {
    id: '3',
    name: 'Discoteca La Rumba Caliente',
    description: 'La mejor música crossover y ambiente festivo para bailar toda la noche. Shows en vivo y DJs reconocidos.',
    images: ['https://picsum.photos/seed/club1/800/600', 'https://picsum.photos/seed/club2/800/600'],
    location: { lat: 4.1501, lng: -73.6355 },
    address: 'Avenida 40 #33-05, Villavicencio',
    category: 'go-out',
    contact: { phone: '3205550011', website: 'www.larumbacaliente.co' },
    priceRange: '$$$',
    hours: { 'Jueves-Sábado': '9pm - 4am' },
    averageRating: 5.0,
    reviews: [],
    isFeatured: true,
  },
  {
    id: '4',
    name: 'Centro Comercial Viva Villavicencio',
    description: 'El centro comercial más grande de la ciudad, con una amplia variedad de tiendas, cines y plazoleta de comidas.',
    images: ['https://picsum.photos/seed/mall1/800/600', 'https://picsum.photos/seed/mall2/800/600', 'https://picsum.photos/seed/mall3/800/600'],
    location: { lat: 4.1305, lng: -73.6208 },
    address: 'Carrera 7 #15-90, Villavicencio',
    category: 'visit',
    contact: { phone: '01800012345', website: 'www.vivavillavicencio.com' },
    priceRange: '$$',
    hours: { 'Lunes-Domingo': '10am - 9pm' },
    averageRating: 3.2,
    reviews: [],
  },
    {
    id: '10',
    name: 'Bioparque Los Ocarros',
    description: 'Hogar de la fauna nativa de los Llanos Orientales. Un plan perfecto para aprender y conectarse con la naturaleza.',
    images: ['https://picsum.photos/seed/ocarros1/800/600', 'https://picsum.photos/seed/ocarros2/800/600'],
    location: { lat: 4.1678, lng: -73.5788 },
    address: 'Km. 3 Vía Restrepo, Villavicencio',
    category: 'visit',
    contact: { website: 'www.bioparquelosocarros.co' },
    priceRange: '$$',
    hours: { 'Miércoles-Lunes': '9am - 4pm' },
    averageRating: 4.8,
    reviews: [],
    isFeatured: true,
  },
];

/**
 * Obtiene lugares de forma asíncrona según los filtros.
 *
 * @param category La categoría por la cual filtrar (ej., comer, visitar, salir, comprar).
 * @param _city La ciudad por la cual filtrar (actualmente no se usa ya que está fija en Villavicencio).
 * @param _neighborhood El barrio por el cual filtrar.
 * @param _priceRange El rango de precios por el cual filtrar.
 * @param _hours El horario por el cual filtrar.
 * @returns Una promesa que se resuelve en un array de objetos Place.
 */
export async function getPlaces(
  category?: PlaceCategory,
  _city?: string,
  _neighborhood?: string,
  _priceRange?: string,
  _hours?: string
): Promise<Place[]> {
  // Simular retraso de llamada a la API
  await new Promise(resolve => setTimeout(resolve, 500));

  let filteredPlaces = mockPlaces;

  if (category) {
    filteredPlaces = filteredPlaces.filter(place => place.category === category);
  }
  // TODO: Implementar otros filtros (barrio, rango de precios, horario) si es necesario

  return filteredPlaces;
}

export async function getPlaceById(id: string): Promise<Place | undefined> {
  // Simular retraso de llamada a la API
  await new Promise(resolve => setTimeout(resolve, 300));
  const place = mockPlaces.find(p => p.id === id);
  if (place) {
    // Calculamos el rating promedio basado en las reseñas reales.
    const placeReviews = mockReviews.filter(review => review.placeId === id);
    const totalRating = placeReviews.reduce((acc, review) => acc + review.rating, 0);
    const averageRating = placeReviews.length > 0 ? totalRating / placeReviews.length : 0;
    
    return {
      ...place,
      reviews: placeReviews.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()),
      averageRating: parseFloat(averageRating.toFixed(1)),
    };
  }
  return undefined;
}

export async function addReview(placeId: string, review: Omit<Review, 'id' | 'placeId' | 'createdAt'>): Promise<Review> {
  // Simular retraso de llamada a la API
  await new Promise(resolve => setTimeout(resolve, 300));
  const newReview: Review = {
    ...review,
    id: `review${mockReviews.length + 1}`,
    placeId,
    createdAt: new Date().toISOString(),
  };
  mockReviews.push(newReview);
  // En una aplicación real, actualizarías el averageRating del lugar aquí o en el backend
  return newReview;
}

    