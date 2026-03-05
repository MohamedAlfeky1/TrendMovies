import { configureStore } from "@reduxjs/toolkit";
import favouriteReducer from "./slices/favouriteSlice";
import moviesReducer from "./slices/moviesSlice";
import tvSeriesReducer from "./slices/tvSeriesSlice";

const store = configureStore({
  reducer: {
    favourite: favouriteReducer,
    movies: moviesReducer,
    series: tvSeriesReducer,
  },
});

export default store;
