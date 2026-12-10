import type { Movie } from "../types";
import MovieCard from "./MovieCard";

type Props = {
  movies: Movie[];
  onSelect: (id: number) => void;
};

export default function MovieList({ movies, onSelect }: Props) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-10">
      <h2 className="mb-6 text-2xl font-bold">전체 영화</h2>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} onSelect={onSelect} />
        ))}
      </div>
    </section>
  );
}
