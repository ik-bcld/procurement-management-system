import { useQuery } from '@tanstack/react-query';

// TODO: Implement React Query hooks for approval data
export const useApprovals = () => {
  return useQuery({
    queryKey: ['approvals', 'pending'],
    queryFn: () => {},
  });
};
