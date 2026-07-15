import type { Job, EmploymentType } from '@/types';

const mockJobs: Job[] = [
  {
    id: 'job1',
    title: 'Desarrollador Full-Stack',
    companyName: 'TecnoSoluciones Meta',
    companyLogo: 'https://picsum.photos/seed/tecnosoluciones/100/100',
    location: 'Villavicencio, Meta',
    description: 'Buscamos un desarrollador Full-Stack con experiencia en React y Node.js para unirse a nuestro equipo innovador. Oportunidad de crecimiento y proyectos desafiantes.',
    employmentType: 'full-time',
    salaryRange: '$3.500.000 - $5.000.000 COP',
    postedDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // hace 2 días
    applyUrl: '#',
    skills: ['React', 'Node.js', 'MongoDB', 'Git'],
    isRemote: false,
    isFeatured: true,
  },
  {
    id: 'job2',
    title: 'Asistente de Marketing Digital',
    companyName: 'Villavo Emprende',
    companyLogo: 'https://picsum.photos/seed/villavoemprende/100/100',
    location: 'Villavicencio, Meta',
    description: 'Apoya en la creación y ejecución de estrategias de marketing digital, manejo de redes sociales y campañas publicitarias. Ideal para recién egresados.',
    employmentType: 'part-time',
    salaryRange: '$1.200.000 - $1.800.000 COP',
    postedDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), // hace 5 días
    applyUrl: '#',
    skills: ['Redes Sociales', 'SEO', 'Copywriting', 'Canva'],
    isRemote: false,
  },
  {
    id: 'job3',
    title: 'Representante de Ventas (Remoto)',
    companyName: 'AgroNegocios Llanos',
    companyLogo: 'https://picsum.photos/seed/agronegocios/100/100',
    location: 'Remoto (Colombia)',
    description: 'Buscamos un representante de ventas proactivo para expandir nuestra cartera de clientes en el sector agrícola. Excelentes comisiones.',
    employmentType: 'full-time',
    salaryRange: 'Comisiones + Base',
    postedDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // hace 1 día
    applyUrl: '#',
    skills: ['Ventas', 'Negociación', 'CRM', 'Comunicación'],
    isRemote: true,
  },
  {
    id: 'job4',
    title: 'Diseñador Gráfico Junior',
    companyName: 'Creativos del Llano',
    companyLogo: 'https://picsum.photos/seed/creativosllano/100/100',
    location: 'Villavicencio, Meta',
    description: 'Participa en la creación de material gráfico para diversos clientes, desde logotipos hasta campañas completas. Se requiere portafolio.',
    employmentType: 'internship',
    salaryRange: 'Salario Mínimo Legal Vigente',
    postedDate: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(), // hace 10 días
    applyUrl: '#',
    skills: ['Adobe Illustrator', 'Photoshop', 'Diseño Web (Básico)'],
    isRemote: false,
  },
];

/**
 * Obtiene de forma asíncrona listados de empleos.
 * @returns Una promesa que se resuelve en un array de objetos Job.
 */
export async function getJobs(filters?: {
  searchTerm?: string;
  employmentType?: EmploymentType | 'all';
  location?: string; // ej., 'villavicencio', 'remoto', 'all'
}): Promise<Job[]> {
  // Simular retraso de llamada a la API
  await new Promise(resolve => setTimeout(resolve, 500));

  let filteredJobs = mockJobs;

  if (filters) {
    if (filters.searchTerm) {
      const term = filters.searchTerm.toLowerCase();
      filteredJobs = filteredJobs.filter(job =>
        job.title.toLowerCase().includes(term) ||
        job.companyName.toLowerCase().includes(term) ||
        job.description.toLowerCase().includes(term) ||
        (job.skills && job.skills.some(skill => skill.toLowerCase().includes(term)))
      );
    }
    if (filters.employmentType && filters.employmentType !== 'all') {
      filteredJobs = filteredJobs.filter(job => job.employmentType === filters.employmentType);
    }
    if (filters.location && filters.location !== 'all') {
      if (filters.location === 'villavicencio') {
        filteredJobs = filteredJobs.filter(job => job.location.toLowerCase().includes('villavicencio') && !job.isRemote);
      } else if (filters.location === 'remoto') {
        filteredJobs = filteredJobs.filter(job => job.isRemote);
      }
    }
  }

  return filteredJobs.sort((a, b) => new Date(b.postedDate).getTime() - new Date(a.postedDate).getTime());
}

export async function getJobById(id: string): Promise<Job | undefined> {
  // Simular retraso de llamada a la API
  await new Promise(resolve => setTimeout(resolve, 300));
  return mockJobs.find(j => j.id === id);
}
