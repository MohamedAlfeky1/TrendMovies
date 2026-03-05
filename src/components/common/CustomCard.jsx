import { Card, CardContent } from "@/components/ui/card";
import { toggleFavourite } from "@/store/slices/favouriteSlice";
import { Play, Star, Heart } from "lucide-react";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router";
import { toast } from "sonner";

const CustomCard = ({ movie, showRate, showPlayBtn }) => {
  const dispatch = useDispatch();

  const favorites = useSelector((state) => state.favourite.favouriteList);

  const isExist = favorites.find((item) => item.id === movie.id);

  const handleFavourite = (e) => {
    dispatch(toggleFavourite(movie));
    if (!isExist) {
      toast.success(`"${movie.title}" added to your collection!`);
    } else {
      toast.error(`"${movie.title}" removed from your collection!`);
    }
  };

  return (
    <Card className="relative overflow-hidden group border-none bg-transparent cursor-pointer">
      <CardContent className="p-0 aspect-2/3 relative">
        <div
          onClick={handleFavourite}
          className="absolute top-3 right-3 z-30 transition-all duration-300 opacity-0 group-hover:opacity-100"
        >
          <div className="flex items-center justify-center h-10 w-10 bg-black/30 backdrop-blur-md rounded-full border border-white/10 hover:bg-white/20 transition-colors">
            <Heart
              className={`w-5 h-5 transition-all duration-300 ${
                isExist
                  ? "text-red-500 fill-red-500 scale-110"
                  : "text-white hover:text-red-500 hover:fill-red-500"
              }`}
            />
          </div>
        </div>
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
          className="w-full h-full object-cover rounded-xl transition-transform duration-500"
        />

        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center rounded-xl">
          {showPlayBtn && (
            <Link
              to={`/${movie.id}`}
              className="absolute flex items-center justify-center p-3 bg-[#efc51f] rounded-full transform -translate-x-10 group-hover:translate-x-0 transition-transform duration-500 shadow-lg"
            >
              <Play className="text-black fill-black w-6 h-6" />
            </Link>
          )}

          {showRate && (
            <div className="absolute bottom-4 left-4 flex items-center gap-1 text-white bg-black/40 px-2 py-1 rounded-md backdrop-blur-sm transform translate-y-10 group-hover:translate-y-0 transition-transform duration-500 delay-75">
              <Star className="text-[#efc51f] fill-[#efc51f] w-4 h-4" />
              <span className="font-bold text-sm">
                {movie.vote_average?.toFixed(1)}
              </span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default CustomCard;
