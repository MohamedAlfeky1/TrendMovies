import axiosInstance from "@/services/axiosConfig";
import CustomCard from "@/components/common/CustomCard";
import CustomTitle from "@/components/common/CustomTitle";
import { Film } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";

const MoviesSection = () => {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(true);
  const { movies } = useSelector((state) => state.movies);

  return (
    <div className="flex flex-col">
      <CustomTitle title={t("home.movies")} icon={Film} />
      <div className="grid grid-cols-4 gap-4">
        {movies.map((movie) => (
          <CustomCard
            movie={movie}
            showPlayBtn={true}
            showRate={true}
            key={movie.id}
          />
        ))}
      </div>
    </div>
  );
};

export default MoviesSection;
