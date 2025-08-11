import { createReducer } from 'reduxsauce';
import Types from '../actions/actionTypes';

export const initialState = {
  userHistory: [],
  bookmark: [],
  books: [],
  subBooks: [],
  bookInfos: [],
  subBookInfos: [],
  chapterInfos: [],
};

const setUserHistory = (state: any, action: any) => {
  const { userHistories } = action.payload;
  return { ...state, userHistory: userHistories };
};

const setBookmarks = (state: any, action: any) => {
  const { bookmark } = action.payload;
  return { ...state, bookmark };
};

const addUserHistory = (state: any, action: any) => {
  const { history } = action.payload;
  return { ...state, userHistory: [...state.userHistory, history] };
};

const addBookmark = (state: any, action: any) => {
  const { bookmark } = action.payload;
  return { ...state, bookmark: [...state.bookmark, bookmark] };
};

const removeBookmark = (state: any, action: any) => {
  const { bookmarkId } = action.payload;
  return { 
    ...state, 
    bookmark: state.bookmark.filter((item: any) => item.id !== bookmarkId) 
  };
};

const setBooks = (state: any, action: any) => {
  const { books } = action.payload;
  return { ...state, books };
};

const setSubBooks = (state: any, action: any) => {
  const { subBooks } = action.payload;
  return { ...state, subBooks };
};

const setBookInfos = (state: any, action: any) => {
  const { bookInfos } = action.payload;
  return { ...state, bookInfos };
};

const setSubBookInfos = (state: any, action: any) => {
  const { subBookInfos } = action.payload;
  return { ...state, subBookInfos };
};

const setChapterInfos = (state: any, action: any) => {
  const { chapterInfos } = action.payload;
  return { ...state, chapterInfos };
};

const resetBookInfo = () => ({
  ...initialState,
});

const actionHandler = {
  [Types.SET_USER_HISTORY]: setUserHistory,
  [Types.ADD_USER_HISTORY]: addUserHistory,
  [Types.SET_BOOKMARKS]: setBookmarks,
  [Types.ADD_BOOKMARK]: addBookmark,
  [Types.REMOVE_BOOKMARK]: removeBookmark,
  [Types.SET_BOOKS]: setBooks,
  [Types.SET_SUB_BOOKS]: setSubBooks,
  [Types.SET_BOOK_INFOS]: setBookInfos,
  [Types.SET_SUB_BOOK_INFOS]: setSubBookInfos,
  [Types.SET_CHAPTER_INFOS]: setChapterInfos,
  [Types.RESET_BOOK]: resetBookInfo,
};

export default createReducer(initialState, actionHandler); 