import apiClient from '@/api/axios';

// TODO: Implement requisition API calls

export const getRequisitions = async (params) => {
  const { data } = await apiClient.get('/v1/requisitions', { params });
  return data;
};

export const createRequisition = async (requisitionData) => {
  const { data } = await apiClient.post('/v1/requisitions', requisitionData);
  return data;
};

// TODO: Add more API functions
