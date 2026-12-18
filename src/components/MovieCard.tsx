'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Play, Star, Plus, Check, Info } from 'lucide-react';
import { Movie } from '@/lib/types';
import { addToPlaylist, removeFromPlaylist, isInPlaylist } from '@/lib/storage';
import { playGlassClick, playGlassHover } from '@/lib/sound';
import { PosterTiltWrapper } from './PosterTiltWrapper';

interface MovieCardProps {
  movie: Movie;
  showCategory?: boolean;
  onOpenDetails?: (movie: Movie) => void;
}

export const MovieCard: React.FC<MovieCardProps> = ({
  movie,
  showCategory = true,
  onOpenDetails,
}) => {
  const router = useRouter();
  const [inList, setInList] = useState(false);

  useEffect(() => {
    setInList(isInPlaylist(movie.id));
    const handleUpdate = () => setInList(isInPlaylist(movie.id));
    window.addEventListener('playlist_changed', handleUpdate);
    return () => window.removeEventListener('playlist_changed', handleUpdate);
  }, [movie.id]);

  const togglePlaylist = (e: React.MouseEvent) => {
    e.stopPropagation();
    playGlassClick();
    if (inList) {
      removeFromPlaylist(movie.id);
    } else {
      addToPlaylist(movie);
    }
  };

  const handleDetails = (e: React.MouseEvent) => {
    e.stopPropagation();
    playGlassClick();
    if (onOpenDetails) {
      onOpenDetails(movie);
    } else {
      router.push(`/movie/${movie.id}`);
    }
  };

  return (
    <PosterTiltWrapper
      onMouseEnter={playGlassHover}
      onClick={() => {
        playGlassClick();
        if (onOpenDetails) {
          onOpenDetails(movie);
        } else {
          router.push(`/movie/${movie.id}`);
        }
      }}
      maxTilt={10}
      hoverScale={1.06}
      hoverY={-7}
      className="group relative rounded-2xl sm:rounded-[1.6rem] overflow-hidden border border-[#E5DDD2] hover:border-[#7A242B]/60 transition-all duration-200 shadow-sm hover:shadow-lg cursor-pointer bg-[#FFFDFB] flex flex-col aspect-[2/3] select-none"
    >
      {/* Poster Image with Subtle Zoom */}
      <img
        src={movie.posterUrl || movie.backdropUrl}
        alt={movie.title}
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
      />

      {/* Warm Cinematic Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#1E0E11] via-[#231215]/45 to-transparent opacity-90 group-hover:opacity-95 transition-opacity duration-300" />

      {/* Top action pills: Rating, Info, and Watchlist */}
      <div className="relative z-10 p-3 sm:p-3.5 flex items-center justify-between">
        {movie.rating ? (
          <span className="flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#FAF5EE]/95 backdrop-blur-md border border-[#E8DFD4] text-[#231215] shadow-xs tabular-nums transition-transform duration-300 group-hover:scale-105">
            <Star className="w-3 h-3 fill-[#C27803] text-[#C27803]" />
            {movie.rating.toFixed(1)}
          </span>
        ) : (
          <div />
        )}

        <div className="flex items-center gap-1.5 opacity-90 sm:opacity-0 sm:-translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">
          <button
            onClick={handleDetails}
            aria-label="Film details"
            className="p-1.5 rounded-full bg-[#FAF7F2]/95 hover:bg-white text-[#3A2427] border border-[#E5DDD2] backdrop-blur-md transition-transform duration-200 hover:scale-115 active:scale-90 shadow-xs"
          >
            <Info className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={togglePlaylist}
            aria-label={inList ? 'Remove from Watchlist' : 'Add to Watchlist'}
            className={`p-1.5 rounded-full backdrop-blur-md transition-transform duration-200 hover:scale-115 active:scale-90 shadow-xs ${
              inList
                ? 'bg-[#7A242B] text-white border border-[#7A242B]'
                : 'bg-[#FAF7F2]/95 hover:bg-white text-[#3A2427] border border-[#E5DDD2]'
            }`}
          >
            {inList ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Hover Center Quick Screen Trigger */}
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10">
        <div className="w-12 h-12 rounded-full bg-[#7A242B]/95 text-white flex items-center justify-center shadow-lg border border-white/25">
          <Play className="w-5 h-5 fill-current ml-0.5" />
        </div>
      </div>

      {/* Bottom Info: Title, Genres & Release Year with Subtle Lift */}
      <div className="relative z-10 mt-auto p-3.5 sm:p-4 space-y-1 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1">
        {showCategory && movie.genres?.[0] && (
          <span className="inline-block text-[10px] uppercase font-sans tracking-wider text-amber-200/90 font-semibold">
            {movie.genres[0]}
          </span>
        )}
        <h3 className="font-serif text-sm sm:text-base font-bold text-white line-clamp-1 leading-snug group-hover:text-amber-100 transition-colors">
          {movie.title}
        </h3>
        <div className="flex items-center justify-between gap-2 text-[11px] text-[#FAF5EE]/80 tabular-nums">
          <div className="flex items-center gap-2">
            {movie.releaseYear && <span>{movie.releaseYear}</span>}
            {movie.runtime && (
              <>
                <span>•</span>
                <span>{movie.runtime}</span>
              </>
            )}
          </div>
          <span className="text-[10px] font-semibold text-amber-200 opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
            Screen →
          </span>
        </div>
      </div>
    </PosterTiltWrapper>
  );
};
