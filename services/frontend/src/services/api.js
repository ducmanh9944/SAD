import axios from 'axios';

const staffApi = axios.create({ baseURL: 'http://localhost:8001' });
const customerApi = axios.create({ baseURL: 'http://localhost:8002' });
const laptopApi = axios.create({ baseURL: 'http://localhost:8003' });
const mobileApi = axios.create({ baseURL: 'http://localhost:8004' });

export function setAuthToken(token) {
  const authHeader = token ? `Bearer ${token}` : '';
  customerApi.defaults.headers.common.Authorization = authHeader;
}

export async function login(payload) {
  const { data } = await customerApi.post('/auth/login', payload);
  return data;
}

export async function register(payload) {
  const { data } = await customerApi.post('/auth/register', payload);
  return data;
}

export async function fetchLaptops() {
  const { data } = await laptopApi.get('/laptops/');
  return data.results || data;
}

export async function fetchLaptopDetail(id) {
  const { data } = await laptopApi.get(`/laptops/${id}`);
  return data;
}

export async function fetchMobiles() {
  const { data } = await mobileApi.get('/mobiles/');
  return data.results || data;
}

export async function fetchMobileDetail(id) {
  const { data } = await mobileApi.get(`/mobiles/${id}`);
  return data;
}

export async function searchProducts(q) {
  const { data } = await customerApi.get('/products/search', { params: { q } });
  return {
    laptops: data.laptops?.results || data.laptops || [],
    mobiles: data.mobiles?.results || data.mobiles || [],
  };
}

export async function getCart() {
  const { data } = await customerApi.get('/cart/');
  return data;
}

export async function addToCart(payload) {
  const { data } = await customerApi.post('/cart/add', payload);
  return data;
}

export async function updateCartItem(id, quantity) {
  const { data } = await customerApi.put(`/cart/update/${id}`, { quantity });
  return data;
}

export async function removeCartItem(id) {
  await customerApi.delete(`/cart/remove/${id}`);
}

export async function getCustomerStats() {
  const { data } = await customerApi.get('/stats');
  return data;
}

export async function getStaffItems() {
  const { data } = await staffApi.get('/items/');
  return data.results || data;
}

export async function createStaffItem(payload) {
  const { data } = await staffApi.post('/items/', payload);
  return data;
}

export async function updateStaffItem(id, payload) {
  const { data } = await staffApi.put(`/items/${id}/`, payload);
  return data;
}

export async function deleteStaffItem(id) {
  await staffApi.delete(`/items/${id}/delete/`);
}
