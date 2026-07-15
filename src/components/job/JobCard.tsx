import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPin, Briefcase, Clock, DollarSign, Building, Zap } from 'lucide-react';
import type { Job } from '@/types';
import { formatDistanceToNow } from 'date-fns';
import { es } from 'date-fns/locale';

interface JobCardProps {
  job: Job;
}

const employmentTypeDisplayNames = {
  'full-time': 'Tiempo Completo',
  'part-time': 'Medio Tiempo',
  contract: 'Contrato',
  temporary: 'Temporal',
  internship: 'Pasantía',
};

export function JobCard({ job }: JobCardProps) {
  const timeSincePosted = formatDistanceToNow(new Date(job.postedDate), { addSuffix: true, locale: es });

  return (
    <Card className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col h-full group">
      <CardHeader className="p-4 pb-2">
        <div className="flex items-start space-x-3">
          {job.companyLogo && (
            <Image
              src={job.companyLogo}
              alt={`${job.companyName} logo`}
              width={50}
              height={50}
              className="rounded-md border object-contain"
              data-ai-hint="company logo"
            />
          )}
          <div className="flex-1">
            <CardTitle className="text-lg mb-0.5 group-hover:text-primary transition-colors leading-tight">
              {/* Usar un Link si existirá una página de detalles del trabajo, de lo contrario, solo texto */}
              {/* <Link href={`/jobs/${job.id}`}>{job.title}</Link> */}
              {job.title}
            </CardTitle>
            <p className="text-sm text-muted-foreground flex items-center">
              <Building className="w-3.5 h-3.5 mr-1.5" />
              {job.companyName}
            </p>
          </div>
          {job.isFeatured && (
             <Badge variant="destructive" className="text-xs ml-auto shrink-0 bg-red-500 hover:bg-red-600">
                <Zap className="w-3 h-3 mr-1" /> destacado
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="p-4 flex-grow space-y-2.5">
        <p className="text-sm text-muted-foreground line-clamp-3">{job.description}</p>
        
        <div className="flex flex-wrap gap-2">
            <Badge variant="secondary" className="capitalize">
                <Briefcase className="w-3 h-3 mr-1.5" />
                {employmentTypeDisplayNames[job.employmentType]}
            </Badge>
             <Badge variant="outline">
                <MapPin className="w-3 h-3 mr-1.5" />
                {job.isRemote ? 'Remoto' : job.location}
            </Badge>
            {job.salaryRange && (
                <Badge variant="outline">
                    <DollarSign className="w-3 h-3 mr-1.5" />
                    {job.salaryRange}
                </Badge>
            )}
        </div>

         {job.skills && job.skills.length > 0 && (
          <div className="pt-1">
            <p className="text-xs font-medium text-muted-foreground mb-1">Habilidades:</p>
            <div className="flex flex-wrap gap-1.5">
              {job.skills.slice(0, 3).map(skill => (
                <Badge key={skill} variant="outline" className="text-xs">{skill}</Badge>
              ))}
              {job.skills.length > 3 && <Badge variant="outline" className="text-xs">+{job.skills.length - 3} más</Badge>}
            </div>
          </div>
        )}
      </CardContent>
      <CardFooter className="p-4 border-t flex items-center justify-between">
        <p className="text-xs text-muted-foreground flex items-center">
          <Clock className="w-3.5 h-3.5 mr-1.5" />
          Publicado {timeSincePosted}
        </p>
        <Button asChild size="sm" variant="default">
          {/* En una aplicación real, esto enlazaría a job.applyUrl o a una página de detalles */}
          <Link href={job.applyUrl || `/jobs/${job.id}`} target={job.applyUrl ? "_blank" : "_self"} rel={job.applyUrl ? "noopener noreferrer" : ""}>
            {job.applyUrl ? 'Aplicar Ahora' : 'Ver Detalles'}
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
