import type { PopularMoviesResponse } from '../types/movie';

const BASE_URL = 'https://api.themoviedb.org/3';
const API_KEY = import.meta.env.VITE_TMDB_API_KEY as string;

export const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

export async function fetchPopularMovies(page = 1): Promise<PopularMoviesResponse> {
  const url = `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=en-US&page=${page}`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`TMDB API error: ${response.status} ${response.statusText}`);
  }

  return response.json() as Promise<PopularMoviesResponse>;
}
