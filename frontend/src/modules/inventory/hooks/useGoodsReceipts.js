import { useQuery } from '@tanstack/react-query';

// TODO: Implement React Query hooks for goods receipt data
export const useGoodsReceipts = (filters) => {
  return useQuery({
    queryKey: ['goodsReceipts', filters],
    queryFn: () => {},
  });
};
