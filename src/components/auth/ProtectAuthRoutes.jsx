import React, { useEffect } from "react";
import { Navigate } from "react-router";
import { toast } from "sonner";

const ProtectAuthRoutes = ({ isloggedIn, redirectPath, children }) => {
  if (localStorage.getItem("isLoggedIn")) {
    return <Navigate to={redirectPath} />;
  } else {
    return children;
  }
};

export default ProtectAuthRoutes;
