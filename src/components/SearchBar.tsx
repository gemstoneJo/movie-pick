// 부모 컴포넌트에서 전달받을 Props 타입 정의
type Props = {
  keyword: string;
  onChange: (value: string) => void;
};

export default function SearchBar({ keyword, onChange }: Props) {
  return (
    <div className="mb-4">
      {/* 영화 제목 검색창 */}
      <input
        type="text"
        value={keyword}
        onChange={(e) => onChange(e.target.value)}
        placeholder="영화 제목을 검색하세요"
        className="w-full rounded-xl border border-white/10 bg-[#151c28] px-4 py-3 text-white"
      />
    </div>
  );
}