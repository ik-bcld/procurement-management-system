import apiClient from '@/api/axios';

// TODO: Implement reports API calls

export const getSpendBySupplier = async (params) => {
  const { data } = await apiClient.get('/v1/reports/spend-by-supplier', { params });
  return data;
};

export const getSpendByDepartment = async (params) => {
  const { data } = await apiClient.get('/v1/reports/spend-by-department', { params });
  return data;
};

// TODO: Add more report API functions
