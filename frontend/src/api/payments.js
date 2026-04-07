import api from './axios';

export const getPayments      = ()      => api.get('/api/payments');
export const getPaymentById   = (id)    => api.get(`/api/payments/${id}`);
export const createPayment    = (data)  => api.post('/api/payments', data);
export const processPayment   = (id)    => api.post(`/api/payments/${id}/process`);
export const failPayment      = (id)    => api.post(`/api/payments/${id}/fail`);
export const deletePayment    = (id)    => api.delete(`/api/payments/${id}`);
