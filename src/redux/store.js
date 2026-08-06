import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import propertyReducer from './propertySlice';
import bookingReducer from './bookingSlice';
import wishlistReducer from './wishlistSlice';
import reviewReducer from './reviewSlice';
import userReducer from './userSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    properties: propertyReducer,
    bookings: bookingReducer,
    wishlist: wishlistReducer,
    reviews: reviewReducer,
    users: userReducer,
  },
});
