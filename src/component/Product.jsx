import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem, removeItem } from "../Redux_tool/Slice";
import {fetchProduct} from '../Redux_tool/productSlice'
const Product = () => {
  const dispatch=useDispatch();
  const producselector=useSelector((state)=>state.products)
   useEffect(()=>{
    dispatch(fetchProduct())
   },[])
   console.log(selector);
   
  return (
    <div style={styles.card}>
      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUdoCQ1FmlXbuHtTDDYNi974e9vZ4fhzEwGg&s" alt="#" style={styles.image} />
      <h3>Mouse 6823 C</h3>
      <p>₹4000</p>

      <button style={styles.button} onClick={()=>dispatch(addItem(1))

      }>
        Add to Cart
      </button>
      <button
        style={styles.removeBtn}
        onClick={() => dispatch(removeItem(1))}
      >
        Remove From Cart
      </button>

      
      
    </div>
  );
};

const styles = {
  card: {
    width: "250px",
    border: "1px solid #ddd",
    borderRadius: "10px",
    padding: "15px",
    textAlign: "center",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
  },
  image: {
    width: "100%",
    height: "180px",
    objectFit: "cover",
  },
  button: {
    backgroundColor: "#2563eb",
    color: "#fff",
    padding: "8px 12px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
 removeBtn: {
    backgroundColor: "#dc2626",
    color: "#fff",
    padding: "8px 12px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    margin: "5px",
  },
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

export default Product;
