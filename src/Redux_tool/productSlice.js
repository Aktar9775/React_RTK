

import {createSlice,createAsyncThunk} from "@reduxjs/toolkit"
export const fetchProduct=createAsyncThunk('product',
  async()=>{
    const resp=await fetch("https://dummyjson.com/products")
    const jsonres=await resp.json();
    return jsonres.products
  }
)
const initialState={
  items:[],
  status:undefined,
  error:null
  
}

const productSlice=createSlice({
  name:"productSlice",
  initialState,
  extraReducers:(builder)=>{
   builder.addCase(fetchProduct.fulfilled,(state,action)=>{
    state.status='Successed',
    state.items=action.payload
   })
  }
})

export default productSlice.reducer