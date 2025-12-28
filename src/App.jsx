import { useState } from 'react'
import {BrowserRouter, Route, Router, Routes} from 'react-router-dom'
import './App.css'
import Comsumer from "./Consumer";
import Header from './component/Header';
import Product from './component/Product';
import { useDispatch } from 'react-redux';
import { removeAllItem } from './Redux_tool/Slice';
import Products from './component/Products';
import CartList from './CartList';

function App() {
  const dispatch=useDispatch();
  return (
    <>
    <BrowserRouter>

        <h1>Redux toolkit</h1>
        <button
        style={styles.clearBtn}
        onClick={() => dispatch(removeAllItem())}
      >
        Clear Cart
      </button>
      <Header/>
      <Routes>
        <Route path='/' element={<Products/>}/>
        <Route path='/cart' element={<CartList/>}/>
      
      </Routes>
        
    </BrowserRouter>
    </>
  )
}
const styles = {
  clearBtn: {
    backgroundColor: "#000",
    color: "#fff",
    padding: "8px 12px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    margin: "5px",
  },
}; 

export default App
