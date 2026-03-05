import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Layout from "./components/layout";

import HomePage from "./pages/home";
import MovieDetails from "./pages/film-details";
import SearchResults from "./pages/search-results";
import CategoryFilms from "./pages/category-films/CategoryFilms";
import FavouritePage from "./pages/favourite";
import LoginPage from "./pages/login";
import SignupPage from "./pages/signup";
import { Toaster } from "@/components/ui/sonner";
import ProtectedRoutes from "./components/auth/ProtectedRoutes";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { moviesAction } from "./store/slices/moviesSlice";
import { tvSeriesAction } from "./store/slices/tvSeriesSlice";
import ProtectAuthRoutes from "./components/auth/ProtectAuthRoutes";

const router = createBrowserRouter([
  {
    path: "/login",
    element: (
      <ProtectAuthRoutes redirectPath={"/"}>
        <LoginPage />
      </ProtectAuthRoutes>
    ),
  },
  {
    path: "/signup",
    element: (
      <ProtectAuthRoutes redirectPath={"/"}>
        <SignupPage />,
      </ProtectAuthRoutes>
    ),
  },
  {
    path: "",
    element: <Layout />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/search", element: <SearchResults /> },
      { path: "/:id", element: <MovieDetails /> },
      { path: "/category/:id/:name", element: <CategoryFilms /> },
      {
        path: "/favourite",
        element: (
          <ProtectedRoutes isloggedIn={true} redirectPath={"/"}>
            <FavouritePage />
          </ProtectedRoutes>
        ),
      },
    ],
  },
]);

function App() {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(moviesAction());
    dispatch(tvSeriesAction());
  }, []);

  return (
    <>
      <RouterProvider router={router} />
      <Toaster
        theme="light"
        position="top-center"
        toastOptions={{
          style: {
            border: "1px solid rgba(255,255,255,0.1)",
          },
        }}
      />
    </>
  );
}

export default App;
