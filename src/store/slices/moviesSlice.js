import axiosInstance from "@/services/axiosConfig";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const moviesAction = createAsyncThunk("movies/getAll", async () => {
  try {
    const res = await axiosInstance.get("/discover/movie", {
      params: {
        include_adult: false,
        page: 1,
        language: "pt-BR",
      },
    });

    return res.data.results;
  } catch (e) {
    throw new Error("Error while retrieving movies");
  }
});

const moviesSlice = createSlice({
  name: "movies",
  initialState: {
    loading: false,
    movies: [],
  },

  extraReducers: (builder) => {
    builder.addCase(moviesAction.pending, (state, action) => {
      state.loading = true;
    });

    builder.addCase(moviesAction.fulfilled, (state, action) => {
      state.loading = false;
      state.movies = action.payload;
    });

    builder.addCase(moviesAction.rejected, (state, action) => {
      state.loading = false;
      state.movies = action.error;
    });
  },
});

export default moviesSlice.reducer;
