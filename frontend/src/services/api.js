import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: `${API_URL}/api/analytics`,
  timeout: 20000
});

export const API = axios.create({
  baseURL: `${API_URL}/api`,
  timeout: 20000
});

export const addCustomer = (customer) => API.post("/data/customers", customer);
export const addProduct = (product) => API.post("/data/products", product);
export const addSale = (sale) => API.post("/data/sales", sale);


// ---- GET requests ----
export const getCustomers = () => API.get("/data/customers");
export const getProducts = () => API.get("/data/products");
export const getSales = () => API.get("/data/sales");

export default api;
