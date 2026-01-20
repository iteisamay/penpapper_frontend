import { configureStore } from '@reduxjs/toolkit'
import pageReducer from './pageRenders/pageSlice';
export default configureStore({
  reducer: {
    pageRenders:pageReducer,
  }
})