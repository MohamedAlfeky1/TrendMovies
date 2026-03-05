import { createSlice } from "@reduxjs/toolkit";

const favouriteSlice = createSlice({
  name: "favourite",
  initialState: {
    favouriteList: [],
    counter: 0,
  },
  reducers: {
    toggleFavourite: (state, action) => {
      const movie = action.payload;

      const isExist = state.favouriteList.find((item) => item.id === movie.id);

      if (isExist) {
        state.favouriteList = state.favouriteList.filter(
          (item) => item.id !== movie.id,
        );

        state.counter--;
      } else {
        state.favouriteList.push(movie);
        state.counter++;
      }
    },
  },
});

export const { toggleFavourite } = favouriteSlice.actions;
export default favouriteSlice.reducer;
