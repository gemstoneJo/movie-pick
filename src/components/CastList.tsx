import { movies } from "../data/movies";

function CastList() {
  const cast = movies[0].cast;

  return (
    <section className="mx-auto max-w-6xl px-8 py-8">
      <div className="border-t border-white/10 pt-8">
        <p className="mb-3 text-sm tracking-widest text-[#d6b780]">03 — CAST</p>

        <h2 className="mb-6 text-3xl font-bold">출연진</h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-lg border border-white/10 bg-[#151c28] p-6">
            <p className="mb-4 text-sm text-[#d6b780]">01</p>
            <h3 className="text-xl font-bold">{cast[0].name}</h3>
            <p className="mt-2 text-gray-400">{cast[0].role}</p>
          </div>

          <div className="rounded-lg border border-white/10 bg-[#151c28] p-6">
            <p className="mb-4 text-sm text-[#d6b780]">02</p>
            <h3 className="text-xl font-bold">{cast[1].name}</h3>
            <p className="mt-2 text-gray-400">{cast[1].role}</p>
          </div>

          <div className="rounded-lg border border-white/10 bg-[#151c28] p-6">
            <p className="mb-4 text-sm text-[#d6b780]">03</p>
            <h3 className="text-xl font-bold">{cast[2].name}</h3>
            <p className="mt-2 text-gray-400">{cast[2].role}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CastList;
