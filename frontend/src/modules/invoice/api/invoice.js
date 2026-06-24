import apiClient from '@/api/axios';

// TODO: Implement invoice API calls

export const getInvoices = async (params) => {
  const { data } = await apiClient.get('/v1/invoices', { params });
  return data;
};

export const createInvoice = async (invoiceData) => {
  const { data } = await apiClient.post('/v1/invoices', invoiceData);
  return data;
};

export const recordPayment = async (invoiceId, paymentData) => {
  const { data } = await apiClient.post(`/v1/invoices/${invoiceId}/pay`, paymentData);
  return data;
};

// TODO: Add more API functions
