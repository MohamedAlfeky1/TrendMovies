import MostPopular from "@/components/most-popular/MostPopular";
import MovieAdBanner from "@/components/movie-ad-banner/MovieAdBanner";
import MoviesSection from "@/components/movies";
import SeriesSection from "@/components/series";
import { useFetch } from "@/hooks/useFetch";
import { moviesAction } from "@/store/slices/moviesSlice";
import { useEffect } from "react";
import { useDispatch } from "react-redux";

const HomePage = () => {
  return (
    <>
      <MostPopular />
      <div className="container mx-auto p-20 flex flex-col gap-30">
        <MovieAdBanner />
        <MoviesSection />
        <SeriesSection />
      </div>
    </>
  );
};

export default HomePage;
