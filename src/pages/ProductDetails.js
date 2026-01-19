import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../services/productService";
import { useCart } from "../context/CartContext";
import "./ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useCart();

  useEffect(() => {
    getProductById(id)
      .then(res => setProduct(res.data))
      .catch(err => console.error(err));
  }, [id]);

  if (!product) {
    return <p className="loading">Loading product...</p>;
  }

  return (
    <div className="product-details-container">
      <div className="product-details-card">
        <div className="details-image">
          <img
            src={product.imageUrl || "https://via.placeholder.com/400"}
            alt={product.name}
          />
        </div>

        <div className="details-info">
          <h2>{product.name}</h2>

          <span className="category-badge">
            {product.category}
          </span>

          <p className="description">
            {product.description || "No description available."}
          </p>

          <h3 className="price">Rs. {product.price}</h3>

          <button
            className="add-to-cart-btn"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
