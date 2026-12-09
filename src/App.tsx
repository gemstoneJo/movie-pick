import Header from "./components/Header";
// import MovieInfo from "./components/MovieInfo";
// import Synopsis from "./components/Synopsis";
// import CastList from "./components/CastList";
// import ReviewList from "./components/ReviewList";
// import RecommendedMovies from "./components/RecommendedMovies";
import { useState, useEffect } from "react";
import type { Movie, LoadStatus, Genre } from "./types";
import MovieList from "./components/MovieList";
import SearchBar from "./components/SearchBar";
import GenreFilter from "./components/GenreFilter";

function App() {
  // ① 영화 데이터 상태
  const [movies, setMovies] = useState<Movie[]>([]);

  // ② 데이터 불러오기 상태
  const [status, setStatus] = useState<LoadStatus>("loading");

  // ③ 오류 메시지 상태
  const [error, setError] = useState("");

  // ★ 추가: 검색어 상태
  const [keyword, setKeyword] = useState("");

  // ★ 추가: 선택한 장르 상태
  const [genre, setGenre] = useState<Genre | "전체">("전체");

  // ④ 서버에서 영화 데이터 불러오기
  async function loadMovies() {
    setStatus("loading");
    setError("");

    try {
      const res = await fetch("/api/movies.json", {
        cache: "no-store",
      });

      if (!res.ok) {
        throw new Error("영화를 불러오지 못했습니다.");
      }

      const data: Movie[] = await res.json();

      setMovies(data);
      setStatus("success");
    } catch (e) {
      setError(e instanceof Error ? e.message : "알 수 없는 오류");
      setStatus("error");
    }
  }

  // ⑤ 페이지 최초 접속 시 영화 불러오기
  useEffect(() => {
    loadMovies();
  }, []);

  // ★ 추가: 검색어와 장르에 맞는 영화만 추출
  const visibleMovies = movies.filter((movie) => {
    // 영화 제목에 검색어가 포함되어 있는지 확인
    const matchesKeyword = movie.title
      .toLowerCase()
      .includes(keyword.trim().toLowerCase());

    // 전체 장르이거나 선택한 장르와 일치하는지 확인
    const matchesGenre =
      genre === "전체" || movie.category === genre;

    // 두 조건을 모두 만족하는 영화만 반환
    return matchesKeyword && matchesGenre;
  });

  // ⑥ 데이터를 불러오는 중
  if (status === "loading") {
    return <p>불러오는 중...</p>;
  }

  // ⑦ 데이터를 불러오지 못한 경우
  if (status === "error") {
    return (
      <div>
        <p>영화를 불러오지 못했습니다.</p>
        <p>{error}</p>
        <button onClick={loadMovies}>다시 시도</button>
      </div>
    );
  }

  // 기존 영화 화면
  return (
    <div className="min-h-screen bg-[#0b1019] text-[#f4eee4]">
      <Header />

      <main className="pb-16">
        {/* 서버 데이터 연결 확인용 (임시) */}
        {/* <p>서버에서 불러온 영화: {movies.length}편</p> */}

        {/* ★ 추가: 검색창 및 장르 필터 */}
        <div className="mx-auto max-w-7xl px-6 pt-8">
          <SearchBar
            keyword={keyword}
            onChange={setKeyword}
          />

          <GenreFilter
            genre={genre}
            onChange={setGenre}
          />
        </div>

        {/* 검색 결과에 따른 영화 목록 표시 */}
        {visibleMovies.length === 0 ? (
          <p className="py-20 text-center text-gray-400">
            검색 결과가 없습니다.
          </p>
        ) : (
          <MovieList movies={visibleMovies} />
        )}

        {/* <MovieInfo />
        <Synopsis />
        <CastList />
        <ReviewList />
        <RecommendedMovies /> */}
      </main>
    </div>
  );
}

export default App;