import type { Movie } from '../../types/movie';
import { IMAGE_BASE_URL } from '../../services/tmdb';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface MovieCardProps {
  movie: Movie;
}

const PLACEHOLDER_URL = 'https://placehold.co/500x750/032541/ffffff?text=No+Poster';

export function MovieCard({ movie }: MovieCardProps) {
  const posterUrl = movie.poster_path
    ? `${IMAGE_BASE_URL}${movie.poster_path}`
    : PLACEHOLDER_URL;

  const releaseYear = movie.release_date ? movie.release_date.slice(0, 4) : 'Unknown';
  const rating = movie.vote_average.toFixed(1);

  return (
    <Card className="flex flex-col overflow-hidden transition-transform duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/40 border-white/10">
      <div className="relative flex-shrink-0">
        <img
          src={posterUrl}
          alt={`${movie.title} poster`}
          loading="lazy"
          className="block w-full aspect-[2/3] object-cover"
        />
        <Badge className="absolute bottom-2 right-2 bg-primary text-white text-xs font-bold">
          ★ {rating}
        </Badge>
      </div>
      <CardContent className="flex flex-col gap-1 p-3 flex-1">
        <h2 className="text-sm font-semibold text-white leading-snug line-clamp-2">
          {movie.title}
        </h2>
        <p className="text-xs text-primary">{releaseYear}</p>
        <p className="text-xs text-white/60 leading-relaxed line-clamp-3">
          {movie.overview}
        </p>
      </CardContent>
    </Card>
  );
}
