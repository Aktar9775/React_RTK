import React from "react";
import { useSelector, useDispatch } from "react-redux";

import { removeAllItem, removeItem } from "./Redux_tool/Slice";
import { useNavigate } from "react-router-dom";
function CartList() {
  const cartSelector = useSelector((state) => state.cart.items);
   console.log(cartSelector );
   
  const dispatch=useDispatch()
  const navigate=useNavigate();
  const handleItem=()=>{
    localStorage.clear();
    dispatch(removeAllItem())
    alert('Order Placed !!')
    navigate("/");
  }
  const totalPrice = cartSelector.reduce(
    (total, item) => total + item.price * (item.quantity || 1),
    0
  );

  return (
    <div style={styles.page}>
      <h2 style={styles.heading}>🛒 Your Cart</h2>

      {cartSelector.length === 0 ? (
        <p style={styles.empty}>Your cart is empty</p>
      ) : (
        <div style={styles.wrapper}>
          {/* CART ITEMS */}
          <div style={styles.items}>
            {cartSelector.map((item) => (
              <div key={item.id} style={styles.card}>
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  style={styles.image}
                />

                <div style={styles.info}>
                  <h4 style={styles.title}>{item.title}</h4>
                  <p style={styles.brand}>{item.brand}</p>
                  <p style={styles.price}>$ {item.price}</p>

                  <div style={styles.qty}>
                    <button style={styles.qtyBtn}>−</button>
                    <span>{item.quantity || 1}</span>
                    <button style={styles.qtyBtn}>+</button>
                  </div>
                </div>

                <button style={styles.trash} onClick={() => dispatch(removeItem(item))}>
                🗑️ 
                </button>
              </div>
            ))}
          </div>

          {/* SUMMARY */}
          <div style={styles.summary}>
            <h3>Order Summary</h3>

            <div style={styles.row}>
              <span>Items</span>
              <span>{cartSelector.length}</span>
            </div>

            <div style={styles.row}>
              <span>Total</span>
              <span style={styles.total}>$ {totalPrice}</span>
            </div>

            <button style={styles.checkout} onClick={handleItem}>Proceed to Checkout</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default CartList;
const styles = {
  page: {
    padding: "30px",
    background: "#f8fafc",
    minHeight: "100vh",
  },

  heading: {
    fontSize: "26px",
    marginBottom: "20px",
  },

  empty: {
    textAlign: "center",
    fontSize: "18px",
    color: "#64748b",
  },

  wrapper: {
    display: "grid",
    gridTemplateColumns: "2fr 1fr",
    gap: "20px",
  },

  items: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },

  card: {
    display: "flex",
    gap: "15px",
    background: "#fff",
    padding: "15px",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
    alignItems: "center",
  },

  image: {
    width: "120px",
    height: "100px",
    objectFit: "cover",
    borderRadius: "8px",
  },

  info: {
    flex: 1,
  },

  title: {
    fontSize: "16px",
    fontWeight: "600",
  },

  brand: {
    fontSize: "13px",
    color: "#64748b",
  },

  price: {
    fontSize: "18px",
    fontWeight: "bold",
    color: "#16a34a",
    margin: "8px 0",
  },

  qty: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },

  qtyBtn: {
    width: "32px",
    height: "32px",
    borderRadius: "50%",
    border: "1px solid #cbd5e1",
    cursor: "pointer",
    fontSize: "18px",
    background: "#fff",
  },

  trash: {
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    background: "rgba(239,68,68,0.12)",
    border: "1px solid rgba(239,68,68,0.3)",
    color: "#ef4444",
    cursor: "pointer",
    fontSize: "18px",
  },

  summary: {
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    height: "fit-content",
    boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
  },

  row: {
    display: "flex",
    justifyContent: "space-between",
    margin: "12px 0",
  },

  total: {
    fontSize: "20px",
    fontWeight: "bold",
  },

  checkout: {
    marginTop: "15px",
    width: "100%",
    padding: "12px",
    background: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    fontSize: "16px",
    cursor: "pointer",
  },
};

