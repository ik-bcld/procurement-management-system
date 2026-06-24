import { useQuery } from '@tanstack/react-query';
// import { getSuppliers } from '../api/supplier';

// TODO: Implement React Query hooks for supplier data
export const useSuppliers = (filters) => {
  return useQuery({
    queryKey: ['suppliers', filters],
    queryFn: () => {}, // Call API
  });
};
