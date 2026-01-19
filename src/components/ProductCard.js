import { deleteProduct } from "../services/productService";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./ProductCard.css";

function ProductCard({ product, onDelete }) {
  const { addToCart } = useCart();

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      deleteProduct(product.id)
        .then(() => onDelete(product.id))
        .catch(err => console.error(err));
    }
  };

  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.imageUrl} alt={product.name} />
      </div>

      <div className="product-info">
        <h3>{product.name}</h3>
        <p className="category">{product.category}</p>
        <p className="price">Rs. {product.price}</p>
      </div>

      <div className="product-actions">
        <button className="btn-cart" onClick={() => addToCart(product)}>
          Add to Cart
        </button>

        <Link to={`/edit-product/${product.id}`}>
          <button className="btn-edit">Edit</button>
        </Link>

        <button className="btn-delete" onClick={handleDelete}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
