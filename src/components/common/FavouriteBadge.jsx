import React from "react";
import { Heart } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router";
import { useSelector } from "react-redux";

const FavouriteBadge = () => {
  const counter = useSelector((state) => state.favourite.counter);

  return (
    <Link
      to={"/favourite"}
      variant="ghost"
      className="relative hover:bg-transparent h-10 w-10 p-0 cursor-pointer flex items-center ml-1"
    >
      <Heart className="w-full  text-white hover:text-red-500 transition-all duration-300 hover:scale-110" />

      <Badge className="absolute -top-2.5 left-6.25 h-6 w-6 flex items-center justify-center rounded-full p-0 bg-red-600 text-white text-xs  border-2 border-[#0a0a0a] shadow-lg">
        {counter > 9 ? "+9" : counter}
      </Badge>
    </Link>
  );
};

export default FavouriteBadge;
