import { useQuery } from "@tanstack/react-query";
import { api } from "../../config/axios";

const useGetComments = (id: string, page: number, limit: number = 12) => {
  return useQuery({
    queryKey: ["comments", id, page],
    queryFn: async () => {
      const res = await api.get(
        `/videos/${id}/comments?limit=${limit}&page=${page}`
      );
      return res.data.data;
    },
    refetchOnWindowFocus: false,
    staleTime: 0,
  });
};

export default useGetComments;
