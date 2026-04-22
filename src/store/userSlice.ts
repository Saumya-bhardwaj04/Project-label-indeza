import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface UserState {
  isLoggedIn: boolean;
  userInfo: null | { name: string; email: string };
  token: string | null;
}

const initialState: UserState = {
  isLoggedIn: false,
  userInfo: null,
  token: null,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    login: (state, action: PayloadAction<{ name: string; email: string; token: string }>) => {
      state.isLoggedIn = true;
      state.userInfo = { name: action.payload.name, email: action.payload.email };
      state.token = action.payload.token;
    },
    logout: (state) => {
      state.isLoggedIn = false;
      state.userInfo = null;
      state.token = null;
    },
  },
});

export const { login, logout } = userSlice.actions;
export default userSlice.reducer;
