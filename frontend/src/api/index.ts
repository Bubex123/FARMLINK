import client from './client';
import { AuthResponse, User } from '@/types';

export const authAPI = {
  register: (data: any): Promise<AuthResponse> =>
    client.post('/auth/register', data).then((res) => res.data),

  login: (email: string, password: string): Promise<AuthResponse> =>
    client.post('/auth/login', { email, password }).then((res) => res.data),

  refreshToken: (refreshToken: string): Promise<any> =>
    client.post('/auth/refresh', { refreshToken }).then((res) => res.data),

  getCurrentUser: (): Promise<{ user: User }> =>
    client.get('/auth/me').then((res) => res.data),
};

export const usersAPI = {
  getProfile: (): Promise<User> =>
    client.get('/users/me').then((res) => res.data),

  updateProfile: (data: any): Promise<User> =>
    client.put('/users/me', data).then((res) => res.data),

  getUserById: (userId: string): Promise<User> =>
    client.get(`/users/${userId}`).then((res) => res.data),
};

export const productsAPI = {
  getProducts: (limit = 20, offset = 0): Promise<any> =>
    client.get(`/products?limit=${limit}&offset=${offset}`).then((res) => res.data),

  getProduct: (productId: string): Promise<any> =>
    client.get(`/products/${productId}`).then((res) => res.data),

  searchProducts: (query: string, limit = 20, offset = 0): Promise<any> =>
    client.get(`/products/search?q=${query}&limit=${limit}&offset=${offset}`).then((res) => res.data),

  getProductsByCategory: (category: string, limit = 20, offset = 0): Promise<any> =>
    client.get(`/products/category/${category}?limit=${limit}&offset=${offset}`).then((res) => res.data),

  getFeaturedProducts: (): Promise<any> =>
    client.get('/products/featured').then((res) => res.data),
};

export const ordersAPI = {
  createOrder: (data: any): Promise<any> =>
    client.post('/orders', data).then((res) => res.data),

  getOrders: (limit = 20, offset = 0): Promise<any> =>
    client.get(`/orders?limit=${limit}&offset=${offset}`).then((res) => res.data),

  getOrder: (orderId: string): Promise<any> =>
    client.get(`/orders/${orderId}`).then((res) => res.data),

  updateOrderStatus: (orderId: string, status: string): Promise<any> =>
    client.put(`/orders/${orderId}/status`, { status }).then((res) => res.data),

  cancelOrder: (orderId: string): Promise<any> =>
    client.put(`/orders/${orderId}/cancel`).then((res) => res.data),
};

export const sellersAPI = {
  createSellerProfile: (data: any): Promise<any> =>
    client.post('/sellers', data).then((res) => res.data),

  getSellers: (limit = 10, offset = 0): Promise<any> =>
    client.get(`/sellers?limit=${limit}&offset=${offset}`).then((res) => res.data),

  getSellerProfile: (sellerId: string): Promise<any> =>
    client.get(`/sellers/${sellerId}`).then((res) => res.data),

  getVerifiedSellers: (): Promise<any> =>
    client.get('/sellers/verified').then((res) => res.data),
};
