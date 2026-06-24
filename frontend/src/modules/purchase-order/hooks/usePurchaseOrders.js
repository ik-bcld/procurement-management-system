import { useQuery } from '@tanstack/react-query';

// TODO: Implement React Query hooks for purchase order data
export const usePurchaseOrders = (filters) => {
  return useQuery({
    queryKey: ['purchaseOrders', filters],
    queryFn: () => {},
  });
};
