import { useEffect, useRef } from 'react';
import { useMovies } from './hooks/useMovies';
import { MovieCard } from './components/MovieCard/MovieCard';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function App() {
  const { movies, loading, error, hasMore, loadMore } = useMovies();
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) loadMore();
      },
      { threshold: 0.1 }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [loadMore]);

  return (
    <div className="max-w-[1400px] mx-auto px-6 py-8">
      <header className="mb-8 pb-4 border-b-2 border-primary">
        <h1 className="text-3xl font-bold text-white tracking-tight">Popular Movies</h1>
      </header>

      <main>
        {error !== null && movies.length === 0 && (
          <Alert variant="destructive" className="max-w-lg mx-auto mt-16">
            <AlertTitle>Failed to load movies</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {!loading && error === null && movies.length === 0 && (
          <div className="text-center py-16 text-white/50">No movies found.</div>
        )}

        {movies.length > 0 && (
          <div className="flex flex-wrap gap-5">
            {movies.map((movie) => (
              <div key={movie.id} className="flex-[1_1_200px] max-w-[240px]">
                <MovieCard movie={movie} />
              </div>
            ))}
          </div>
        )}

        <div ref={sentinelRef} className="h-px" />

        {loading && (
          <div className="text-center py-10 text-white/50 text-sm">
            {movies.length === 0 ? 'Loading movies...' : 'Loading more...'}
          </div>
        )}

        {!hasMore && movies.length > 0 && (
          <div className="text-center py-8 text-white/30 text-sm">
            All movies loaded
          </div>
        )}
      </main>
    </div>
  );
}
