import React from "react";
import adBanner from "../../assets/images/ad_banner2.jpg";
import { Link } from "react-router";
import { useFetch } from "@/hooks/useFetch";

const MovieAdBanner = () => {
  return (
    <Link to={"/1084242"}>
      <div className="w-full ">
        <div className="relative w-full h-75 md:h-112.5 overflow-hidden rounded-xl shadow-2xl group cursor-pointer">
          <img
            src={adBanner}
            alt="Zootopia 2 Banner"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />

          <div className="absolute inset-0  flex flex-col justify-center p-12">
            <div className="max-w-md space-y-4">
              <span className="inline-block bg-[#efc51f] text-black px-3 py-1 rounded-md text-xs font-bold uppercase tracking-widest">
                Coming Soon to Theaters
              </span>

              <h1 className="text-white text-4xl md:text-6xl font-black italic tracking-tighter">
                ZOOTOPIA <span className="text-[#efc51f]">2</span>
              </h1>

              <p className="text-gray-200 text-sm md:text-base leading-relaxed line-clamp-2">
                Judy Hopps and Nick Wilde return for an all-new, wild, and
                thrilling adventure in the city of animals!
              </p>
            </div>
          </div>

          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-white/5 pointer-events-none"></div>
        </div>
      </div>
    </Link>
  );
};

export default MovieAdBanner;
