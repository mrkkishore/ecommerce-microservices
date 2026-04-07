import api from './axios';

export const getOrders         = ()           => api.get('/api/orders');
export const getOrderById      = (id)         => api.get(`/api/orders/${id}`);
export const createOrder       = (data)       => api.post('/api/orders', data);
export const updateOrderStatus = (id, status) => api.patch(`/api/orders/${id}/status`, null, { params: { status } });
export const deleteOrder       = (id)         => api.delete(`/api/orders/${id}`);
