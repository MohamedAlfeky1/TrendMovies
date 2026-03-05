import axiosInstance from "@/services/axiosConfig";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const tvSeriesAction = createAsyncThunk("series/getAll", async () => {
  try {
    const res = await axiosInstance.get("/tv/popular", {
      params: {
        include_adult: false,
        page: 1,
      },
    });

    return res.data.results;
  } catch (e) {
    throw new Error("Error while retrieving movies");
  }
});

const tvSeriesSlice = createSlice({
  name: "series",
  initialState: {
    loading: false,
    series: [],
  },

  extraReducers: (builder) => {
    builder.addCase(tvSeriesAction.pending, (state, action) => {
      state.loading = true;
    });

    builder.addCase(tvSeriesAction.fulfilled, (state, action) => {
      state.loading = false;
      state.series = action.payload;
    });

    builder.addCase(tvSeriesAction.rejected, (state, action) => {
      state.loading = false;
      state.series = action.error;
    });
  },
});

export default tvSeriesSlice.reducer;
