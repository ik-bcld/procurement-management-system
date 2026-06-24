import apiClient from '@/api/axios';

// TODO: Implement supplier API calls

export const getSuppliers = async (params) => {
  const { data } = await apiClient.get('/v1/suppliers', { params });
  return data;
};

export const createSupplier = async (supplierData) => {
  const { data } = await apiClient.post('/v1/suppliers', supplierData);
  return data;
};

// TODO: Add more API functions
