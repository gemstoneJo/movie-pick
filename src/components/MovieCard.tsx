import type { Movie } from "../types";

// 기존 영화 관련 유틸리티 함수 불러오기
import {
  getAverageRating,
  formatRuntime,
  getAgeRatingLabel,
} from "../utils/movie";

// 부모 컴포넌트에서 전달받을 Props 타입
type Props = {
  movie: Movie;
};

export default function MovieCard({ movie }: Props) {
  // 평균 평점 계산
  const averageRating = getAverageRating(movie.reviews);

  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-[#151c28]">
      {/* 영화 포스터 */}
      <img
        src={movie.poster}
        alt={movie.title}
        className="aspect-[2/3] w-full object-cover"
      />

      {/* 영화 정보 */}
      <div className="p-4">
        {/* 영화 제목 */}
        <h2 className="text-xl font-bold">{movie.title}</h2>

        {/* 장르 및 상영 시간 */}
        <p className="mt-2 text-sm text-gray-400">
          {movie.category} · {formatRuntime(movie.runtime)}
        </p>

        {/* 관람 등급 */}
        <p className="mt-2 text-sm text-gray-400">
          {getAgeRatingLabel(movie.ageRating)}
        </p>

        {/* 상영 상태 */}
        <p className="mt-2 text-sm text-gray-400">
          {movie.showStatus}
        </p>

        {/* 평균 평점: 리뷰가 없으면 "리뷰 없음" 표시 */}
        <p className="mt-2 text-sm text-yellow-400">
          {movie.reviews.length === 0
            ? "리뷰 없음"
            : `★ ${averageRating.toFixed(1)}점`}
        </p>

        {/* 전체 리뷰 개수 */}
        <p className="mt-1 text-xs text-gray-400">
          리뷰 {movie.reviews.length}개
        </p>
      </div>
    </div>
  );
}