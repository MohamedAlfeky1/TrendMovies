import axiosInstance from "@/services/axiosConfig";
import CarouselSection from "@/components/common/CarouselSection";
import CustomTitle from "@/components/common/CustomTitle";
import { TrendingUp } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";

const MostPopular = () => {
  const { t } = useTranslation();
  const { movies } = useSelector((state) => state.movies);

  return (
    <div className=" bg-[#131720]">
      <div className="mx-auto px-38 pt-20 pb-20">
        <CustomTitle title={t("home.popular")} icon={TrendingUp} />
        <CarouselSection
          name={""}
          movies={movies}
          showPlayBtn={true}
          showRate={true}
        />
      </div>
    </div>
  );
};

export default MostPopular;
