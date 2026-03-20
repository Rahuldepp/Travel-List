import { createSlice } from "@reduxjs/toolkit"

const initialState={
    cities:[]
}
        
const citySlice=createSlice({
    name:"cities",
    initialState,
    reducers:{
        addCity(state,action){
            state.cities.push(action.payload)
        },
        deleteCity(state,action){
           state.cities= state.cities.filter(city=>city.id!=action.payload);
        }
    }
})

export const getallCities=(state)=>state.city.cities

export const{addCity,deleteCity} = citySlice.actions
export default citySlice.reducer;