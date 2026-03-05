import React, { useEffect, useState } from "react";
import {
  Star,
  Clock,
  Play,
  Calendar,
  Globe,
  Monitor,
  Info,
} from "lucide-react";
import { useParams } from "react-router";
import axiosInstance from "@/services/axiosConfig";
import { useTranslation } from "react-i18next";

const MovieDetails = () => {
  const { t } = useTranslation();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  const { id } = useParams();

  useEffect(() => {
    const fetchMovieData = async () => {
      try {
        const response = await axiosInstance.get(`/movie/${id}`);
        setMovie(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching data:", error);
        setLoading(false);
      }
    };
    fetchMovieData();
  }, [id]);

  if (loading)
    return (
      <div className="text-white text-center p-20">
        {t("filmDetails.loadingMovieDetails")}
      </div>
    );

  if (!movie)
    return (
      <div className="text-white text-center p-20">
        {t("filmDetails.couldNotLoad")}
      </div>
    );

  return (
    <div className="w-full p-20 bg-[#0a0a0a]">
      <div className="relative w-full min-h-150 rounded-[2.5rem] overflow-hidden shadow-2xl bg-[#131720]">
        <div className="absolute inset-0">
          <img
            src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
            alt="Backdrop"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-linear-to-r from-[#131720] via-[#131720]/95 to-transparent"></div>
        </div>

        <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start h-full p-8 md:p-16 gap-12">
          <div className="shrink-0 group relative">
            <div className="relative overflow-hidden rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.8)] border border-white/10 transition-all duration-500 group-hover:scale-105">
              <img
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
                className="w-56 md:w-80 aspect-2/3 object-cover"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="bg-[#efc51f] p-5 rounded-full shadow-2xl transform scale-75 group-hover:scale-100 transition-transform duration-500">
                  <Play className="text-black fill-black w-8 h-8" />
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1 flex flex-col gap-8 text-left w-full pt-4">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl font-black text-white italic tracking-tighter drop-shadow-2xl">
                {movie.title}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-5">
              <div className="flex items-center gap-2 bg-[#efc51f] text-black px-4 py-2 rounded-2xl font-black shadow-lg">
                <Star size={20} fill="black" />
                <span className="text-lg">
                  {movie.vote_average?.toFixed(1)}
                </span>
                <span className="text-[10px] font-bold opacity-60 ml-1 border-l border-black/20 pl-2">
                  TMDB
                </span>
              </div>

              <div className="flex gap-2">
                {movie.genres?.map((genre) => (
                  <span
                    key={genre.id}
                    className="text-white/60 text-xs font-bold border border-white/10 px-4 py-2 rounded-xl bg-white/5"
                  >
                    {genre.name}
                  </span>
                ))}
              </div>
            </div>

            <div className="max-w-3xl space-y-4">
              <div className="flex items-center gap-2 text-[#efc51f]">
                <Info size={20} />
                <h3 className="font-black uppercase text-sm tracking-[0.2em]">
                  {t("filmDetails.overview")}
                </h3>
              </div>
              <p className="text-gray-300 text-lg leading-relaxed font-medium">
                {movie.overview}
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-8 pt-6 border-t border-white/10">
              <div className="space-y-1">
                <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">
                  {t("filmDetails.releaseDate")}
                </p>
                <div className="flex items-center gap-2 text-white">
                  <Calendar size={16} className="text-[#efc51f]" />
                  <p className="font-black text-lg">{movie.release_date}</p>
                </div>
              </div>

              <div className="space-y-1">
                <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">
                  {t("filmDetails.runtime")}
                </p>
                <div className="flex items-center gap-2 text-white">
                  <Clock size={16} className="text-[#efc51f]" />
                  <p className="font-black text-lg">{movie.runtime} {t("common.min")}</p>
                </div>
              </div>

              <div className="space-y-1">
                <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">
                  {t("filmDetails.popularity")}
                </p>
                <div className="flex items-center gap-2 text-white">
                  <Monitor size={16} className="text-[#efc51f]" />
                  <p className="font-black text-lg">
                    {Math.round(movie.popularity)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
