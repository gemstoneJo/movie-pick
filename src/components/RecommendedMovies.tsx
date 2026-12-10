import type { Movie } from "../types";
import { formatRuntime } from "../utils/movie";

// ★ 추가: 부모에게 전달받을 Props 타입
type Props = {
  movies: Movie[];
  selectedId: number;
};

// ★ 수정: 전체 영화와 선택한 영화 ID 전달받기
function RecommendedMovies({ movies, selectedId }: Props) {
  // ★ 추가: 현재 선택한 영화를 제외한 나머지 영화
  const recommendedMovies = movies.filter((movie) => movie.id !== selectedId);

  return (
    <section className="mx-auto max-w-6xl px-8 py-8">
      <div className="border-t border-white/10 pt-8">
        <p className="mb-3 text-sm tracking-widest text-[#d6b780]">
          05 — RECOMMENDED
        </p>

        <h2 className="mb-6 text-3xl font-bold">추천 영화</h2>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
          {/* ★ 수정: 추천 영화 반복 출력 */}
          {recommendedMovies.map((movie) => (
            <article
              key={movie.id}
              className="overflow-hidden rounded-lg border border-white/10 bg-[#151c28]"
            >
              <img
                src={movie.poster}
                alt={movie.title}
                className="aspect-[2/3] w-full object-cover"
              />

              <div className="p-5">
                <p className="mb-2 text-sm text-[#d6b780]">{movie.category}</p>

                <h3 className="text-xl font-bold">{movie.title}</h3>

                <p className="mt-3 text-sm text-gray-400">
                  {formatRuntime(movie.runtime)}
                </p>

                <p className="mt-1 text-sm text-gray-400">
                  감독 | {movie.director}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default RecommendedMovies;
