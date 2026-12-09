import type { Genre } from "../types";

// 전체 장르 목록
const genres: (Genre | "전체")[] = [
  "전체",
  "SF",
  "코미디",
  "로맨스",
  "공포",
  "드라마",
  "판타지",
];

// 부모 컴포넌트에서 전달받을 Props 타입
type Props = {
  genre: Genre | "전체";
  onChange: (value: Genre | "전체") => void;
};

export default function GenreFilter({ genre, onChange }: Props) {
  return (
    <div className="mb-6 flex flex-wrap gap-2">
      {/* 장르별 버튼 생성 */}
      {genres.map((item) => (
        <button
          key={item}
          onClick={() => onChange(item)}
          className={`cursor-pointer rounded-xl px-4 py-2 text-sm font-semibold ${
            genre === item
              ? "bg-[#e8c88e] text-[#0b1019]"
              : "border border-white/10 bg-[#151c28] text-gray-400 hover:bg-white/10"
          }`}
        >
          {item}
        </button>
      ))}
    </div>
  );
}