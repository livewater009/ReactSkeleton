import { createReducer } from 'reduxsauce';
import Types from '../actions/actionTypes';

export const initialState = {
  users: [],
};

const setUser = (state: any, action: any) => {
  const { user } = action.payload;
  return { ...state, userHistory: user };
};

const addUser = (state: any, action: any) => {
  const { user } = action.payload;
  return { ...state, userHistory: [...state.userHistory, user] };
};

const resetUserInfo = () => ({
  ...initialState,
});

const actionHandler = {
  [Types.SET_USER]: setUser,
  [Types.ADD_USER]: addUser,
  [Types.RESET_USER]: resetUserInfo,
};

export default createReducer(initialState, actionHandler); 