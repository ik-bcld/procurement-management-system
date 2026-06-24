import apiClient from '@/api/axios';

// TODO: Implement approval API calls

export const getPendingApprovals = async () => {
  const { data } = await apiClient.get('/v1/approvals/pending');
  return data;
};

export const approveApproval = async (approvalId, comments) => {
  const { data } = await apiClient.post(`/v1/approvals/${approvalId}/approve`, { comments });
  return data;
};

export const rejectApproval = async (approvalId, comments) => {
  const { data } = await apiClient.post(`/v1/approvals/${approvalId}/reject`, { comments });
  return data;
};

// TODO: Add more API functions
