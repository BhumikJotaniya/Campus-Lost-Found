import api from './api';

// filters: { search, type, category, status }
export const getItems = async (filters = {}) => {
  const params = {};
  Object.entries(filters).forEach(([key, value]) => {
    if (value) params[key] = value;
  });

  const { data } = await api.get('/items', { params });
  return data;
};

export const getItemById = async (id) => {
  const { data } = await api.get(`/items/${id}`);
  return data;
};

export const createItem = async (itemData) => {
  const { data } = await api.post('/items', itemData);
  return data;
};

export const updateItem = async (id, itemData) => {
  const { data } = await api.put(`/items/${id}`, itemData);
  return data;
};

export const deleteItem = async (id) => {
  const { data } = await api.delete(`/items/${id}`);
  return data;
};

export const getMyPosts = async () => {
  const { data } = await api.get('/items/my-posts');
  return data;
};

export const CATEGORIES = [
  'Electronics',
  'ID Cards',
  'Books',
  'Bags',
  'Keys',
  'Wallets',
  'Clothing',
  'Other',
];
