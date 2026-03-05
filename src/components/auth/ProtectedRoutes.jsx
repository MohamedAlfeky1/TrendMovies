import React, { useEffect } from "react";
import { Navigate } from "react-router";
import { toast } from "sonner";

const ProtectedRoutes = ({ redirectPath, children }) => {
  useEffect(() => {
    if (localStorage.getItem("isLoggedIn") === null) {
      toast.error("Access Denied! You need to log in first.");
    }
  }, []);

  if (localStorage.getItem("isLoggedIn")) {
    return children;
  } else {
    return <Navigate to={redirectPath} />;
  }
};

export default ProtectedRoutes;
