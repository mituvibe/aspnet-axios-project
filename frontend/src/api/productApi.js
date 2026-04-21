import axiosClient from './axiosClient';

const productApi = {
  // GET /api/products
  getAll: () => axiosClient.get('/products'),

  // GET /api/products/:id
  getById: (id) => axiosClient.get(`/products/${id}`),

  // POST /api/products
  create: (data) => axiosClient.post('/products', data),

  // PUT /api/products/:id
  update: (id, data) => axiosClient.put(`/products/${id}`, data),

  // DELETE /api/products/:id
  delete: (id) => axiosClient.delete(`/products/${id}`),
};

export default productApi;
