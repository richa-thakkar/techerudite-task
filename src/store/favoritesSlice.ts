import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type EventItem = {
  id: string;
  title: string;
  date?: string;
  location?: string;
  image?: string;
  raw?: any;
};

const initialState: EventItem[] = [];

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    addFavorite: (state, action: PayloadAction<EventItem>) => {
      const exists = state.find((e) => e.id === action.payload.id);
      if (!exists) state.push(action.payload);
    },
    removeFavorite: (state, action: PayloadAction<string>) => {
      return state.filter((e) => e.id !== action.payload);
    },
  },
});

export const { addFavorite, removeFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;
