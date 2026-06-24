import { useQuery } from '@tanstack/react-query';

// TODO: Implement React Query hooks for requisition data
export const useRequisitions = (filters) => {
  return useQuery({
    queryKey: ['requisitions', filters],
    queryFn: () => {},
  });
};
