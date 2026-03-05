import { TrendingUp } from "lucide-react";
import React from "react";

const CustomTitle = ({ title, icon: Icon }) => {
  return (
    <div className="flex flex-col gap-2 mb-8">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-[#efc51f]/10 rounded-lg">
          <Icon className="text-[#efc51f] w-6 h-6 " />
        </div>

        <h1 className="text-4xl font-black text-[#efc51f] tracking-tighter drop-shadow-2xl italic uppercase">
          {title}
        </h1>
      </div>

      <div className="relative h-1 w-full max-w-250px mt-2 overflow-hidden rounded-full">
        <div className="absolute inset-0 bg-linear-to-r from-[#efc51f] via-[#efc51f]/50 to-transparent"></div>
      </div>
    </div>
  );
};

export default CustomTitle;
