import type { Movie } from "../types";

// ★ 추가: 부모에게 전달받을 Props 타입
type Props = {
  movie: Movie;
};

// ★ 수정: 선택한 영화 전달받기
function CastList({ movie }: Props) {
  const cast = movie.cast;

  return (
    <section className="mx-auto max-w-6xl px-8 py-8">
      <div className="border-t border-white/10 pt-8">
        <p className="mb-3 text-sm tracking-widest text-[#d6b780]">03 — CAST</p>

        <h2 className="mb-6 text-3xl font-bold">출연진</h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {/* ★ 수정: map으로 출연진 반복 출력 */}
          {cast.map((person, index) => (
            <div
              key={person.id}
              className="rounded-lg border border-white/10 bg-[#151c28] p-6"
            >
              <p className="mb-4 text-sm text-[#d6b780]">{index + 1}</p>

              <h3 className="text-xl font-bold">{person.name}</h3>

              <p className="mt-2 text-gray-400">{person.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CastList;
