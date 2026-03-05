import React, { useState, useEffect } from "react";
import { Search, Globe } from "lucide-react";
import CaruselBtns from "@/components/common/CaruselBtns";
import { Link, useNavigate } from "react-router";
import FavouriteBadge from "@/components/common/FavouriteBadge";
import axiosInstance from "@/services/axiosConfig";
import { Button } from "../ui/button";
import { useTranslation } from "react-i18next";

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const [genres, setGenres] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const toggleLanguage = () => {
    const newLang = i18n.language === "en" ? "ar" : "en";
    i18n.changeLanguage(newLang);
    window.location.reload();
  };

  const handleSearch = () => {
    navigate(`/search?q=${encodeURIComponent(query)}`);
  };

  const isLogedIn = localStorage.getItem("isLoggedIn");

  useEffect(() => {
    const fetchGenres = async () => {
      try {
        setLoading(true);
        const res = await axiosInstance.get("/genre/movie/list");
        setGenres(res.data.genres || []);
      } catch (error) {
        console.error("Error fetching genres:", error);
        setGenres([]);
      } finally {
        setLoading(false);
      }
    };

    fetchGenres();
  }, []);

  return (
    <nav className="bg-[#0a0a0a] text-white px-40 py-4 flex justify-center flex-col gap-9">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 ">
          <Link to={"/"}>
            <span className="text-3xl font-bold tracking-tighter leading-none">
              Trend<span className="text-red-600">Movies</span>
            </span>
          </Link>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative flex items-center bg-[#161b22] border border-gray-800 rounded-full overflow-hidden focus-within:border-gray-600 transition-all">
            <div className="pl-5 text-gray-500">
              <Search size={18} />
            </div>
            <input
              type="text"
              placeholder={t("common.searchPlaceholder")}
              className="w-full bg-transparent px-4 py-2 text-sm outline-none placeholder:text-gray-500"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSearch();
                }
              }}
            />
            <Button
              variant="ghost"
              size="sm"
              className="mr-2 h-8 px-3 hover:bg-gray-700"
              onClick={handleSearch}
            >
              {t("common.search")}
            </Button>
          </div>
          <Button
            variant="outline"
            className="bg-transparent flex items-center gap-2"
            onClick={toggleLanguage}
            title={t("common.language")}
          >
            <Globe size={18} />
            {i18n.language === "en" ? t("common.arabic") : t("common.english")}
          </Button>
          {isLogedIn ? (
            <FavouriteBadge />
          ) : (
            <>
              <Button variant="outline" className="bg-transparent" asChild>
                <Link to="/login">{t("navbar.login")}</Link>
              </Button>
              <Button variant="outline" className="bg-transparent" asChild>
                <Link to="/signup">{t("navbar.signup")}</Link>
              </Button>
            </>
          )}
        </div>
      </div>
      <div className="flex items-center gap-3">
        {!loading && genres.length > 0 && <CaruselBtns data={genres} />}
      </div>
    </nav>
  );
};

export default Navbar;
