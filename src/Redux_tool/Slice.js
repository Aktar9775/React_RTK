import { createSlice } from "@reduxjs/toolkit";
const initialState={
  items:localStorage.getItem("Cart")?JSON.parse(localStorage.getItem('Cart')):[]
}
//Action
const addCart=createSlice({
  name:"cart",
  initialState,
  reducers:{
    addItem:(state,action)=>{
      //state.value+=1;
      console.log(action.payload);
      state.items.push(action.payload)
      localStorage.setItem("Cart",JSON.stringify(state.items))
    },
    removeItem:(state,action)=>{
     const cartData=state.items.filter(item=>item.id!=action.payload.id)
     state.items=cartData;
     localStorage.setItem("Cart",JSON.stringify(cartData))
    },
    removeAllItem:(state)=>{
      state.items=[];
    }
  }
})

export const{addItem,removeItem,removeAllItem}=addCart.actions;
export default addCart.reducer