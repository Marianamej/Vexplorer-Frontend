
'use client';

import { useState, useEffect, useRef } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ClipCard } from '@/components/clip/ClipCard';
import { getClips } from '@/services/clips';
import type { Clip } from '@/types';
import { Skeleton } from '@/components/ui/skeleton';
import { Video } from 'lucide-react';
import Image from 'next/image';

export default function ClipsPage() {
  const [clips, setClips] = useState<Clip[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentClipIndex, setCurrentClipIndex] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function loadClips() {
      setIsLoading(true);
      try {
        const allClips = await getClips();
        setClips(allClips);
      } catch (error) {
        console.error("Falló la carga de clips:", error);
      }
      setIsLoading(false);
    }
    loadClips();
  }, []);

  const handleScroll = () => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const { scrollTop, clientHeight } = container;
    // Usar un umbral para evitar cambios de índice accidentales
    const index = Math.round(scrollTop / clientHeight);
    if (index !== currentClipIndex) {
      setCurrentClipIndex(index);
    }
  };
  
  const scrollToNext = () => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const nextIndex = (currentClipIndex + 1) % clips.length;
    container.scrollTo({
      top: nextIndex * container.clientHeight,
      behavior: 'smooth'
    });
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    container?.addEventListener('scroll', handleScroll, { passive: true });
    return () => container?.removeEventListener('scroll', handleScroll);
  }, [currentClipIndex]); // Depender de currentClipIndex para re-evaluar si es necesario

  const currentClipBg = clips[currentClipIndex]?.thumbnailUrl;

  return (
    <div className="flex flex-col min-h-screen bg-black">
      <Header />
      <main className="flex-grow flex flex-col justify-center items-center overflow-hidden relative">
        {currentClipBg && (
          <Image
            key={currentClipBg}
            src={currentClipBg}
            alt="Fondo de video"
            fill
            className="object-cover transition-all duration-500"
            style={{
              filter: 'blur(30px) brightness(0.6)',
              transform: 'scale(1.2)',
            }}
          />
        )}
        
        <div
          ref={scrollContainerRef}
          className="w-full h-full overflow-y-auto snap-y snap-mandatory scrollbar-hide"
        >
          {isLoading ? (
            <div className="snap-center flex items-center justify-center h-full">
              <Skeleton className="w-full h-full md:w-auto md:max-w-sm md:aspect-[9/16] md:h-[calc(100vh-8rem)] rounded-xl" />
            </div>
          ) : clips.length > 0 ? (
            clips.map((clip, index) => (
              <div key={clip.id} id={`clip-${index}`} className="snap-center h-full w-full flex items-center justify-center p-0 md:py-4">
                 <div className="w-full md:max-w-sm h-full md:h-[calc(100vh-8rem)] md:rounded-xl overflow-hidden shadow-2xl bg-black">
                    <ClipCard 
                        clip={clip} 
                        isActive={index === currentClipIndex}
                        onEnded={scrollToNext}
                    />
                 </div>
              </div>
            ))
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-white">
               <Video className="h-24 w-24 text-muted-foreground mb-4" />
              <h2 className="text-2xl font-bold">No hay clips disponibles</h2>
              <p className="text-muted-foreground">Vuelve más tarde para ver videos de negocios locales.</p>
            </div>
          )}
        </div>
      </main>
      <style jsx global>{`
        body {
          overflow: hidden; /* Evita el scroll en el body, solo en el contenedor de clips */
        }
        main {
          height: calc(100vh - 64px); /* Altura de la cabecera */
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;  /* IE and Edge */
          scrollbar-width: none;  /* Firefox */
        }
        footer {
            display: none;
        }
      `}</style>
    </div>
  );
}
