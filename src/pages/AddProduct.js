import { useState } from "react";
import { createProduct } from "../services/productService";
import "./AddProduct.css";

function AddProduct() {
  const [product, setProduct] = useState({
    name: "",
    description: "",
    category: "",
    price: "",
    quantity: "",
    imageUrl: ""
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    let tempErrors = {};

    if (!product.name.trim()) tempErrors.name = "Product name is required";
    if (!product.category.trim()) tempErrors.category = "Category is required";
    if (!product.price || product.price <= 0) tempErrors.price = "Price must be greater than 0";
    if (!product.quantity || product.quantity < 0) tempErrors.quantity = "Quantity must be 0 or more";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    setLoading(true);

    createProduct(product)
      .then(() => {
        alert("✅ Product added successfully!");
        setProduct({
          name: "",
          description: "",
          category: "",
          price: "",
          quantity: "",
          imageUrl: ""
        });
        setErrors({});
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  };

  return (
    <div className="add-product-container">
      <h2>Add New Clothing Item</h2>

      <form className="add-product-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Product Name</label>
          <input
            name="name"
            value={product.name}
            onChange={handleChange}
            placeholder="Classic Cotton T-Shirt"
          />
          {errors.name && <span className="error">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label>Category</label>
          <input
            name="category"
            value={product.category}
            onChange={handleChange}
            placeholder="T-Shirts, Jeans"
          />
          {errors.category && <span className="error">{errors.category}</span>}
        </div>

        <div className="form-group">
          <label>Price (Rs.)</label>
          <input
            type="number"
            name="price"
            value={product.price}
            onChange={handleChange}
          />
          {errors.price && <span className="error">{errors.price}</span>}
        </div>

        <div className="form-group">
          <label>Quantity</label>
          <input
            type="number"
            name="quantity"
            value={product.quantity}
            onChange={handleChange}
          />
          {errors.quantity && <span className="error">{errors.quantity}</span>}
        </div>

        <div className="form-group">
          <label>Image URL</label>
          <input
            name="imageUrl"
            value={product.imageUrl}
            onChange={handleChange}
            placeholder="https://image-link.jpg"
          />
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            name="description"
            value={product.description}
            onChange={handleChange}
            placeholder="Soft fabric, perfect fit, breathable material..."
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Adding..." : "Add Product"}
        </button>
      </form>
    </div>
  );
}

export default AddProduct;
