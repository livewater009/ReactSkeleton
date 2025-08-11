import { createStore, combineReducers, applyMiddleware } from 'redux'
import thunk from 'redux-thunk'
import bookReducer from '../reducers/bookReducer'

const rootReducer = combineReducers({
  book: bookReducer,
})

export type RootState = ReturnType<typeof rootReducer>

export const store = createStore(rootReducer, applyMiddleware(thunk)) 