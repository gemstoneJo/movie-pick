import Header from "./components/Header";
import MovieInfo from "./components/MovieInfo";
import Synopsis from "./components/Synopsis";
import CastList from "./components/CastList";
import ReviewList from "./components/ReviewList";
import RecommendedMovies from "./components/RecommendedMovies";

function App() {
  return (
    <div className="min-h-screen bg-[#0b1019] text-[#f4eee4]">
      <Header />

      <main className="pb-16">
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
