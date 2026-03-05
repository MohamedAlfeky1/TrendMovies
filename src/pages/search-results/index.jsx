import React, { useEffect, useState } from "react";
import axiosInstance from "@/services/axiosConfig";
import CustomCard from "@/components/common/CustomCard";
import { useSearchParams } from "react-router";
import { useTranslation } from "react-i18next";

const SearchResults = () => {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  const query = searchParams.get("q");

  useEffect(() => {
    const fetchResults = async () => {
      setLoading(true);
      try {
        const response = await axiosInstance.get("/search/movie", {
          params: {
            query: query,
            include_adult: false,
            page: 1,
          },
        });
        setResults(response.data.results);
      } catch (error) {
        console.error("Search failed:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, [query]);

  return (
    <div className="bg-[#131720] min-h-screen p-20">
      <h2 className="text-white text-2xl mb-6">
        {t("search.resultsFor")} <span className="text-[#efc51f]">"{query}"</span>
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {results.length > 0 ? (
          results.map((movie) => <CustomCard key={movie.id} movie={movie} />)
        ) : (
          <p className="text-gray-400">{t("search.noMoviesFound")}</p>
        )}
      </div>
    </div>
  );
};

export default SearchResults;
