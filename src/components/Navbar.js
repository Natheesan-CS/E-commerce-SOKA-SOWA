import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./Navbar.css";

function Navbar() {
  const { cartItems } = useCart();

  return (
    <header className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <Link to="/" className="logo">
          SOWA<span>Fashion</span>
        </Link>

        {/* Navigation */}
        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/add-product">Add Product</Link>

          <Link to="/cart" className="cart-link">
            Cart
            <span className="cart-count">{cartItems.length}</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
