import axios from "axios";

const API_URL = "http://localhost:8080/api/products";

// READ
export const getAllProducts = () => axios.get(API_URL);
export const getProductById = (id) => axios.get(`${API_URL}/${id}`);

// CREATE
export const createProduct = (product) => axios.post(API_URL, product);

// UPDATE
export const updateProduct = (id, product) =>
  axios.put(`${API_URL}/${id}`, product);

// DELETE
export const deleteProduct = (id) =>
  axios.delete(`${API_URL}/${id}`);
