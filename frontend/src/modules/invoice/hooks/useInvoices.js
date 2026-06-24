import { useQuery } from '@tanstack/react-query';

// TODO: Implement React Query hooks for invoice data
export const useInvoices = (filters) => {
  return useQuery({
    queryKey: ['invoices', filters],
    queryFn: () => {},
  });
};
