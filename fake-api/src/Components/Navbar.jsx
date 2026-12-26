import React from "react";
import { useNavigate } from "react-router-dom";
const Navbar = ({ search, setSearch }) => {
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      <div className="logo">MyStore</div>

      <ul className="nav-links">
        <li>
          <a href="/">Home</a>
        </li>
        <li>
          <a href="/products">Products</a>
        </li>
        <li>
          <a href="/categories">Categories</a>
        </li>
        <li>
          <a href="/about">About</a>
        </li>
        <li>
          <a href="/contact">Contact</a>
        </li>
      </ul>

      <input
        type="text"
        placeholder="Search products"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="nav-right">
        <span>🛒 Cart</span>
        <button
          onClick={() => {
            navigate("/login");
          }}
        >
          Login
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
