import React from "react";
import { Link } from "react-router";

const BlurBtn = ({ btnName, link, target }) => {
  return (
    <Link
      to={link}
      target={target}
      className="text-sm bg-white/10 hover:bg-[#efc51f] hover:text-black text-white backdrop-blur-md border border-white/20 px-3 py-2 rounded-xl transition-all duration-300 transform active:scale-95 shadow-lg "
    >
      {btnName}
    </Link>
  );
};

export default BlurBtn;
