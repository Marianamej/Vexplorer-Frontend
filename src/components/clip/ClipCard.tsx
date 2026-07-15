
'use client';

import { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Card } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Heart, MessageCircle, Share2, MapPin, Play, Pause } from 'lucide-react';
import type { Clip } from '@/types';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface ClipCardProps {
  clip: Clip;
  isActive: boolean;
  onEnded: () => void;
}

export function ClipCard({ clip, isActive, onEnded }: ClipCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (isActive) {
      videoRef.current?.play().catch(error => console.error("Video play failed:", error));
      setIsPlaying(true);
    } else {
      if (videoRef.current) {
        videoRef.current.pause();
        videoRef.current.currentTime = 0;
      }
      setIsPlaying(false);
    }
  }, [isActive]);
  
  // Esta es la función que se llamará al tocar el video.
  const handleVideoClick = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play().catch(error => console.error("Video play failed:", error));
        setIsPlaying(true);
      }
    }
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1).replace('.0', '') + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1).replace('.0', '') + 'k';
    return num;
  };
  
  const mapEmbedUrl = clip.mapEmbedUrl;

  return (
    <div className="w-full h-full rounded-none md:rounded-xl shadow-lg overflow-hidden relative border-none group bg-black" onClick={handleVideoClick}>
      
      <video
        ref={videoRef}
        src={clip.videoUrl}
        loop={false}
        onEnded={onEnded}
        className="w-full h-full object-cover"
        playsInline
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />
      
      {/* Icono de Play/Pausa que aparece y desaparece */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className={`p-4 bg-black/40 rounded-full backdrop-blur-sm transition-all duration-300 ${isPlaying ? 'opacity-0 scale-75' : 'opacity-100 scale-100'}`}>
              <Play className="w-12 h-12 text-white fill-white" />
          </div>
      </div>
      
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30 pointer-events-none"></div>
      
      <div className="absolute inset-0 z-10 flex flex-col p-4 text-white">
        
        <div className="flex-grow"></div>

        <div className="flex justify-between items-end gap-4">
          <div className="flex-1 space-y-2 pr-4 min-w-0 pointer-events-auto">
            <div className="flex items-center gap-3">
              <Avatar className="h-11 w-11 border-2 border-white">
                <AvatarImage src={clip.placeAvatar} alt={clip.placeName} />
                <AvatarFallback>{clip.placeName.substring(0, 2)}</AvatarFallback>
              </Avatar>
              <div>
                <h3 className="font-bold text-lg truncate">{clip.placeName}</h3>
                <p className="text-xs text-white/80 flex items-center gap-1.5 truncate">
                    <MapPin className="inline w-3 h-3" />
                    {clip.placeAddress}
                </p>
              </div>
            </div>
            <p className="text-sm line-clamp-2">{clip.description}</p>
             <Link href={`/places/${clip.placeId}`} className="block pointer-events-auto" onClick={(e) => e.stopPropagation()}>
                <Button size="sm" variant="outline" className="w-full sm:w-auto bg-white/10 border-white/20 hover:bg-white/20 text-white backdrop-blur-sm">Ver negocio</Button>
            </Link>
          </div>

          <div className="flex flex-col items-center gap-4 pointer-events-auto">
            <Button
              size="icon"
              variant="ghost"
              className="h-12 w-12 rounded-full bg-black/20 hover:bg-black/40 text-white flex flex-col items-center gap-1 backdrop-blur-sm"
              onClick={(e) => { e.stopPropagation(); setIsLiked(!isLiked); }}
            >
              <Heart className={`transition-all ${isLiked ? "fill-red-500 text-red-500" : "fill-transparent"}`} />
              <span className="text-xs font-semibold">{formatNumber(clip.likes + (isLiked ? 1 : 0))}</span>
            </Button>
            <Button size="icon" variant="ghost" className="h-12 w-12 rounded-full bg-black/20 hover:bg-black/40 text-white flex flex-col items-center gap-1 backdrop-blur-sm" onClick={(e) => e.stopPropagation()}>
              <MessageCircle />
              <span className="text-xs font-semibold">{formatNumber(clip.comments)}</span>
            </Button>
            <Button size="icon" variant="ghost" className="h-12 w-12 rounded-full bg-black/20 hover:bg-black/40 text-white flex flex-col items-center gap-1 backdrop-blur-sm" onClick={(e) => e.stopPropagation()}>
              <Share2 />
              <span className="text-xs font-semibold">{formatNumber(clip.shares)}</span>
            </Button>
            <Dialog onOpenChange={(open) => { if (!open && isActive) { videoRef.current?.play() } else if(open) { videoRef.current?.pause() } }}>
              <DialogTrigger asChild>
                <Button
                    size="icon"
                    variant="ghost"
                    className="h-12 w-12 rounded-full bg-black/20 hover:bg-black/40 text-white flex flex-col items-center gap-1 backdrop-blur-sm"
                    onClick={(e) => e.stopPropagation()}
                  >
                  <MapPin />
                </Button>
              </DialogTrigger>
              <DialogContent className="p-0 border-none max-w-2xl w-full" onClick={(e) => e.stopPropagation()}>
                <DialogHeader className='p-4 pb-0'>
                  <DialogTitle className="text-foreground flex items-center gap-2"><MapPin className="text-primary"/> {clip.placeName}</DialogTitle>
                </DialogHeader>
                 <div className="aspect-video w-full h-full bg-muted">
                    <iframe
                        src={mapEmbedUrl}
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen={false}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title={`Mapa de ${clip.placeName}`}
                    ></iframe>
                  </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>
    </div>
  );
}
