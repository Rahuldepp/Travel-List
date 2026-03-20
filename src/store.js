import { configureStore } from '@reduxjs/toolkit';
import userSlice from './features/home/userSlice'
import citySlice from './features/countries/countrySlice';

const store=configureStore({

    reducer:{
        user:userSlice,
        city:citySlice
    }
})

export default store;