import type { Movie } from "../types";
import { getAverageRating } from "../utils/movie";

// ★ 추가: 부모에게 전달받을 Props 타입
type Props = {
  movie: Movie;
};

// ★ 수정: 선택한 영화를 전달받기
function ReviewList({ movie }: Props) {
  // 선택한 영화의 리뷰 배열
  const reviews = movie.reviews;

  // 기존 유틸리티 함수로 평균 평점 계산
  const average = getAverageRating(reviews);

  return (
    <section className="mx-auto max-w-6xl px-8 py-8">
      <div className="border-t border-white/10 pt-8">
        <p className="mb-3 text-sm tracking-widest text-[#d6b780]">
          04 — REVIEWS
        </p>

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-3xl font-bold">
            관람객 리뷰 ({reviews.length}개)
          </h2>

          <div className="flex items-center gap-2">
            <span className="text-3xl text-[#d6b780]">★</span>

            {/* ★ 수정: 리뷰가 없는 경우도 처리 */}
            <span className="text-4xl font-bold text-[#d6b780]">
              {reviews.length === 0 ? "리뷰 없음" : average.toFixed(1)}
            </span>

            <span className="text-gray-400">/ 10</span>
          </div>
        </div>

        {/* ★ 수정: map으로 전체 리뷰 반복 출력 */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="rounded-lg border border-white/10 bg-[#151c28] p-6"
            >
              <p className="mb-4 text-[#d6b780]">★ {review.rating} / 10</p>

              <p className="leading-relaxed text-gray-300">{review.comment}</p>

              <p className="mt-6 text-sm text-gray-400">— {review.author}</p>
            </div>
          ))}
        </div>

        <p className="mt-4 text-xs text-gray-500">
          ※ 과제 실습용으로 작성된 가상 관람객 리뷰입니다.
        </p>
      </div>
    </section>
  );
}

export default ReviewList;
