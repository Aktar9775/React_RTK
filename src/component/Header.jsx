import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const Header = () => {
  const cartSelector = useSelector((state) => state.cart.items);

  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>
        <Link to="/" style={styles.link}>
          MyShop
        </Link>
      </h2>

      <Link to="/cart" style={styles.link}>
        <div style={styles.cart}>
          🛒
          <span style={styles.badge}>
            {cartSelector.length}
          </span>
        </div>
      </Link>
    </nav>
  );
};

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 30px",
    backgroundColor: "#0f172a",
  },

  link: {
    textDecoration: "none",
    color: "#fff",
  },

  logo: {
    fontSize: "22px",
    fontWeight: "bold",
  },

  cart: {
    position: "relative",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "6px",
    fontSize: "16px",
  },

  badge: {
    backgroundColor: "#ef4444",
    borderRadius: "999px",
    padding: "2px 8px",
    fontSize: "12px",
    fontWeight: "bold",
  },
};

export default Header;
