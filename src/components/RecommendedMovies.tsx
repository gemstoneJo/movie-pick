import { movies } from "../data/movies";
import { formatRuntime } from "../utils/movie";

function RecommendedMovies() {
  return (
    <section className="mx-auto max-w-6xl px-8 py-8">
      <div className="border-t border-white/10 pt-8">
        <p className="mb-3 text-sm tracking-widest text-[#d6b780]">
          05 — RECOMMENDED
        </p>

        <h2 className="mb-6 text-3xl font-bold">추천 영화</h2>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
          {/* 반지의 제왕 */}
          <article className="overflow-hidden rounded-lg border border-white/10 bg-[#151c28]">
            <img
              src={movies[1].poster}
              alt={movies[1].title}
              className="aspect-[2/3] w-full object-cover"
            />

            <div className="p-5">
              <p className="mb-2 text-sm text-[#d6b780]">
                {movies[1].category}
              </p>

              <h3 className="text-xl font-bold">{movies[1].title}</h3>

              <p className="mt-3 text-sm text-gray-400">
                {formatRuntime(movies[1].runtime)}
              </p>

              <p className="mt-1 text-sm text-gray-400">
                감독 | {movies[1].director}
              </p>
            </div>
          </article>

          {/* 세 얼간이 */}
          <article className="overflow-hidden rounded-lg border border-white/10 bg-[#151c28]">
            <img
              src={movies[2].poster}
              alt={movies[2].title}
              className="aspect-[2/3] w-full object-cover"
            />

            <div className="p-5">
              <p className="mb-2 text-sm text-[#d6b780]">
                {movies[2].category}
              </p>

              <h3 className="text-xl font-bold">{movies[2].title}</h3>

              <p className="mt-3 text-sm text-gray-400">
                {formatRuntime(movies[2].runtime)}
              </p>

              <p className="mt-1 text-sm text-gray-400">
                감독 | {movies[2].director}
              </p>
            </div>
          </article>

          {/* 컨저링 */}
          <article className="overflow-hidden rounded-lg border border-white/10 bg-[#151c28]">
            <img
              src={movies[3].poster}
              alt={movies[3].title}
              className="aspect-[2/3] w-full object-cover"
            />

            <div className="p-5">
              <p className="mb-2 text-sm text-[#d6b780]">
                {movies[3].category}
              </p>

              <h3 className="text-xl font-bold">{movies[3].title}</h3>

              <p className="mt-3 text-sm text-gray-400">
                {formatRuntime(movies[3].runtime)}
              </p>

              <p className="mt-1 text-sm text-gray-400">
                감독 | {movies[3].director}
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export default RecommendedMovies;
