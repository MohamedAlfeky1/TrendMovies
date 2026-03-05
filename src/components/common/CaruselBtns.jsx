import BlurBtn from "@/components/ui/BlurBtn";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import React from "react";

const CaruselBtns = ({ data, link }) => {
  return (
    <Carousel className="w-full">
      <CarouselContent className="-ml-2 flex">
        {data &&
          data.map((item) => (
            <CarouselItem key={item.id} className="pl-4 basis-auto ">
              <div className="py-2">
                <BlurBtn
                  btnName={item.name}
                  link={`/category/${item.id}/${item.name}`}
                />
              </div>
            </CarouselItem>
          ))}
      </CarouselContent>
    </Carousel>
  );
};

export default CaruselBtns;
