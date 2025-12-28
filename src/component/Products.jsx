import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProduct } from "../Redux_tool/productSlice";
import { addItem, removeItem } from "../Redux_tool/Slice";

const Products = () => {
  const dispatch = useDispatch();
  
  const { items, status, error } = useSelector((state) => state.products);
  const cartSelector = useSelector((state) => state.cart.items);


  useEffect(() => {
    dispatch(fetchProduct());
  }, [dispatch]);

  if (status === "loading") return <h2>Loading...</h2>;
  if (status === "failed") return <h2>Error: {error}</h2>;

  return (
    <div style={styles.container}>
      {items.map((item) => (
        <div key={item.id} style={styles.card}>
          <img src={item.thumbnail} alt={item.title} style={styles.image} />

          {/* Brand */}
          <p style={styles.brand}>{item.brand}</p>

          {/* Title */}
          <h4 style={styles.title}>{item.title}</h4>

          {/* Price */}
          <p style={styles.price}>${item.price}</p>

          {/* Rating */}
          <div style={styles.rating}>⭐ {item.rating}</div>
          {cartSelector.some(
            cartItem => cartItem.id === item.id ) ? (
              <button
                style={styles.cartDBtn}  onClick={() => dispatch(removeItem(item))}
              >
                🗑️ Remove from Cart
              </button>
            ) : (
              <button
                style={styles.cartBtn}
                onClick={() => dispatch(addItem(item))}
              >
                🛒 Add to Cart
              </button>
            )
          }
          {/* Add to Cart */}
        </div>
      ))}
    </div>
  );
};

const styles = {
  container: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
    gap: "24px",
    padding: "30px",
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: "12px",
    padding: "16px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    textAlign: "center",
    transition: "transform 0.3s ease",
  },

  image: {
    width: "100%",
    height: "180px",
    objectFit: "cover",
    borderRadius: "8px",
  },

  brand: {
    fontSize: "13px",
    color: "#6b7280",
    marginTop: "8px",
    textTransform: "uppercase",
    letterSpacing: "1px",
  },

  title: {
    fontSize: "16px",
    margin: "6px 0",
    fontWeight: "600",
  },

  price: {
    fontSize: "22px",
    color: "#16a34a",
    fontWeight: "bold",
    margin: "6px 0",
  },

  rating: {
    fontSize: "14px",
    color: "#f59e0b",
    marginBottom: "10px",
  },

  cartBtn: {
    width: "100%",
    padding: "10px",
    backgroundColor: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "15px",
    fontWeight: "500",
  },
  cartDBtn: {
    width: "100%",
    padding: "10px",
    backgroundColor: "#db533bff",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "15px",
    fontWeight: "500",
  },
};

export default Products;
