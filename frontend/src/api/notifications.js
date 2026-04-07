import api from './axios';

export const getNotifications    = ()      => api.get('/api/notifications');
export const getNotificationById = (id)    => api.get(`/api/notifications/${id}`);
export const sendNotification    = (data)  => api.post('/api/notifications', data);
export const deleteNotification  = (id)    => api.delete(`/api/notifications/${id}`);
