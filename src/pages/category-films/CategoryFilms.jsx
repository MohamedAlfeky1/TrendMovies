import React, { useEffect, useState } from "react";
import axiosInstance from "@/services/axiosConfig";
import { Film, ChevronLeft, ChevronRight } from "lucide-react";
import CustomTitle from "@/components/common/CustomTitle";
import { useParams } from "react-router";
import CustomCard from "@/components/common/CustomCard";
import { useTranslation } from "react-i18next";

const CategoryPage = () => {
  const { t } = useTranslation();
  const { id, name } = useParams();
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    setCurrentPage(1);
  }, [id]);

  useEffect(() => {
    const fetchCategoryMovies = async () => {
      setLoading(true);
      try {
        const response = await axiosInstance.get("/discover/movie", {
          params: {
            with_genres: id,
            sort_by: "popularity.desc",
            page: currentPage,
          },
        });
        setMovies(response.data.results);
        setTotalPages(500);
      } catch (error) {
        console.error("Error fetching category movies:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategoryMovies();
  }, [id, currentPage]);

  return (
    <div className="bg-[#131720] min-h-screen p-20 flex flex-col">
      <CustomTitle title={name} icon={Film} />

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {movies.map((movie) => (
          <CustomCard
            movie={movie}
            showPlayBtn={true}
            showRate={true}
            key={movie.id}
          />
        ))}
      </div>

      <div className="flex items-center justify-center gap-6 mt-12 pb-10">
        <button
          onClick={() => setCurrentPage(currentPage - 1)}
          disabled={currentPage === 1}
          className="p-3 rounded-full border border-white/10 text-white hover:bg-[#efc51f] hover:text-black transition-all disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-white"
        >
          <ChevronLeft size={24} />
        </button>

        <div className="flex items-center gap-2">
          <span className="text-[#efc51f] font-black text-xl">
            {currentPage}
          </span>
          <span className="text-gray-500 font-bold">/</span>
          <span className="text-gray-500 font-bold">{totalPages}</span>
        </div>

        <button
          onClick={() => setCurrentPage(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="p-3 rounded-full border border-white/10 text-white hover:bg-[#efc51f] hover:text-black transition-all disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-white"
        >
          <ChevronRight size={24} />
        </button>
      </div>
    </div>
  );
};

export default CategoryPage;
