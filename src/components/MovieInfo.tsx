import type { Movie } from "../types";
import { formatRuntime, getAgeRatingLabel } from "../utils/movie";

// ★ 추가: 부모에게 전달받을 Props 타입
type Props = {
  movie: Movie;
};

// ★ 수정: 선택한 영화를 Props로 전달받기
function MovieInfo({ movie }: Props) {
  return (
    <section className="mx-auto max-w-6xl px-8 py-12">
      <div className="flex flex-col gap-10 md:flex-row md:items-center">
        {/* 영화 포스터 */}
        <img
          src={movie.poster}
          alt={movie.title}
          className="w-full max-w-72 rounded-lg shadow-2xl"
        />

        {/* 영화 기본 정보 */}
        <div>
          <p className="mb-4 text-sm tracking-widest text-[#d6b780]">
            01 — FEATURED FILM
          </p>

          {/* ★ 수정: 고정된 영화 제목 대신 선택한 영화 제목 */}
          <h2 className="text-5xl font-bold tracking-widest md:text-7xl">
            {movie.title}
          </h2>

          <div className="mt-6 flex flex-wrap gap-3">
            <span className="rounded-full border border-white/20 px-4 py-1">
              {movie.category}
            </span>

            <span className="rounded-full bg-[#d6b780] px-4 py-1 text-black">
              {getAgeRatingLabel(movie.ageRating)}
            </span>

            <span className="rounded-full border border-white/20 px-4 py-1">
              {formatRuntime(movie.runtime)}
            </span>
          </div>

          <p className="mt-6 text-gray-400">감독 | {movie.director}</p>

          <p className="mt-2 text-gray-400">{movie.showStatus}</p>
        </div>
      </div>
    </section>
  );
}

export default MovieInfo;
