import React from "react";
import { useSelector } from "react-redux";
import { Heart, Film, ArrowLeft } from "lucide-react";
import { Link } from "react-router";
import CustomTitle from "@/components/common/CustomTitle";
import CustomCard from "@/components/common/CustomCard";
import { useTranslation } from "react-i18next";

const FavouritePage = () => {
  const { t } = useTranslation();
  const favorites = useSelector((state) => state.favourite.favouriteList);

  return (
    <div className="bg-[#131720] min-h-screen p-20">
      <CustomTitle title={t("favourite.myFavorites")} icon={Heart} />

      {favorites.length === 0 ? (
        <div className="flex flex-col items-center justify-center mt-20 text-gray-500">
          <Film className="w-20 h-20 mb-4 opacity-20" />
          <h2 className="text-2xl font-bold mb-4">
            {t("favourite.emptyList")}
          </h2>
          <p className="mb-8 text-center max-w-md">
            {t("favourite.emptyListDescription")}
          </p>
          <Link
            to="/"
            className="flex items-center gap-2 bg-[#efc51f] text-black px-6 py-2 rounded-full font-bold hover:bg-[#d4ae1b] transition-colors"
          >
            <ArrowLeft size={18} />
            {t("favourite.browseMovies")}
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 mt-10">
          {favorites.map((movie) => (
            <CustomCard
              key={movie.id}
              movie={movie}
              showRate={true}
              showPlayBtn={true}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default FavouritePage;
