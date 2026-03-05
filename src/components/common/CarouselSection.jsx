import React, { useEffect, useState } from "react";

import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Play, Star } from "lucide-react";
import axiosInstance from "@/services/axiosConfig";
import CustomCard from "./CustomCard";

const CarouselSection = ({ name, movies, showRate, showPlayBtn }) => {
  return (
    <Carousel className="w-full max-w-full">
      <CarouselContent className="-ml-2 md:-ml-4">
        {movies.map((movie) => (
          <CarouselItem
            key={movie.id}
            className="pl-2 md:pl-4 md:basis-1/3 lg:basis-1/5"
          >
            <div className="p-1">
              <CustomCard movie={movie} showPlayBtn={true} showRate={true} />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
};

export default CarouselSection;
