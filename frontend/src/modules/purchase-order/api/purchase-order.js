import apiClient from '@/api/axios';

// TODO: Implement purchase order API calls

export const getPurchaseOrders = async (params) => {
  const { data } = await apiClient.get('/v1/purchase-orders', { params });
  return data;
};

export const createPurchaseOrder = async (poData) => {
  const { data } = await apiClient.post('/v1/purchase-orders', poData);
  return data;
};

// TODO: Add more API functions
