import type { Movie } from "../types";

// ★ 추가: 부모에게 전달받을 Props 타입
type Props = {
  movie: Movie;
};

// ★ 수정: 선택한 영화 전달받기
function Synopsis({ movie }: Props) {
  return (
    <section className="mx-auto max-w-6xl px-8 py-8">
      <div className="border-t border-white/10 pt-8">
        <p className="mb-3 text-sm tracking-widest text-[#d6b780]">
          02 — SYNOPSIS
        </p>

        <h2 className="mb-6 text-3xl font-bold">줄거리</h2>

        <p className="leading-loose text-gray-300">{movie.synopsis}</p>
      </div>
    </section>
  );
}

export default Synopsis;
