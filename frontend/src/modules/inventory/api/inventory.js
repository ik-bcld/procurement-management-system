import apiClient from '@/api/axios';

// TODO: Implement inventory API calls

export const getGoodsReceipts = async (params) => {
  const { data } = await apiClient.get('/v1/inventory/receipts', { params });
  return data;
};

export const createGoodsReceipt = async (grnData) => {
  const { data } = await apiClient.post('/v1/inventory/receipts', grnData);
  return data;
};

// TODO: Add more API functions
