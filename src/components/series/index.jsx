import CustomCard from "@/components/common/CustomCard";
import CustomTitle from "@/components/common/CustomTitle";
import { Tv } from "lucide-react";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";

const SeriesSection = () => {
  const { t } = useTranslation();
  const { series } = useSelector((state) => state.series);
  return (
    <div className="flex flex-col">
      <CustomTitle title={t("home.tvSeries")} icon={Tv} />
      <div className="grid grid-cols-4 gap-4">
        {series.map((series) => (
          <CustomCard
            movie={series}
            showPlayBtn={true}
            showRate={true}
            key={series.id}
          />
        ))}
      </div>
    </div>
  );
};

export default SeriesSection;
