import Header from "./components/Header";
import MovieInfo from "./components/MovieInfo";
import Synopsis from "./components/Synopsis";
import CastList from "./components/CastList";
import ReviewList from "./components/ReviewList";
import RecommendedMovies from "./components/RecommendedMovies";
import { useState, useEffect } from "react";
import type { Movie, LoadStatus } from "./types";

function App() {
  // ① 영화 데이터 상태
  const [movies, setMovies] = useState<Movie[]>([]);

  // ② 데이터 불러오기 상태
  const [status, setStatus] = useState<LoadStatus>("loading");

  // ③ 오류 메시지 상태
  const [error, setError] = useState("");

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
        <p>서버에서 불러온 영화: {movies.length}편</p>

        <MovieInfo />
        <Synopsis />
        <CastList />
        <ReviewList />
        <RecommendedMovies />
      </main>
    </div>
  );
}

export default App;
