import { movies } from "../data/movies";
import { getAverageRating } from "../utils/movie";

function ReviewList() {
  const reviews = movies[0].reviews;
  const average = getAverageRating(reviews);

  return (
    <section className="mx-auto max-w-6xl px-8 py-8">
      <div className="border-t border-white/10 pt-8">
        <p className="mb-3 text-sm tracking-widest text-[#d6b780]">
          04 — REVIEWS
        </p>

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-3xl font-bold">관람객 리뷰</h2>

          <div className="flex items-center gap-2">
            <span className="text-3xl text-[#d6b780]">★</span>

            <span className="text-4xl font-bold text-[#d6b780]">
              {average.toFixed(1)}
            </span>

            <span className="text-gray-400">/ 10</span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-lg border border-white/10 bg-[#151c28] p-6">
            <p className="mb-4 text-[#d6b780]">★ {reviews[0].rating} / 10</p>
            <p className="leading-relaxed text-gray-300">
              {reviews[0].comment}
            </p>
            <p className="mt-6 text-sm text-gray-400">— {reviews[0].author}</p>
          </div>

          <div className="rounded-lg border border-white/10 bg-[#151c28] p-6">
            <p className="mb-4 text-[#d6b780]">★ {reviews[1].rating} / 10</p>
            <p className="leading-relaxed text-gray-300">
              {reviews[1].comment}
            </p>
            <p className="mt-6 text-sm text-gray-400">— {reviews[1].author}</p>
          </div>

          <div className="rounded-lg border border-white/10 bg-[#151c28] p-6">
            <p className="mb-4 text-[#d6b780]">★ {reviews[2].rating} / 10</p>
            <p className="leading-relaxed text-gray-300">
              {reviews[2].comment}
            </p>
            <p className="mt-6 text-sm text-gray-400">— {reviews[2].author}</p>
          </div>
        </div>

        <p className="mt-4 text-xs text-gray-500">
          ※ 과제 실습용으로 작성된 가상 관람객 리뷰입니다.
        </p>
      </div>
    </section>
  );
}

export default ReviewList;
