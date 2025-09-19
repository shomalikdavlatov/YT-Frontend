import { useQuery } from "@tanstack/react-query";
import { api } from "../../config/axios";

const useGetVideos = (page: number, category: string, limit: number) => {
  return useQuery({
    queryKey: ["videos", page, category],
    queryFn: async () => {
      const res = await api.get(
        `/videos/all?page=${page}&limit=${limit}&category=${category}`
      );
      return res.data;
    },
    refetchOnWindowFocus: false,
    staleTime: 0,
  });
};

export default useGetVideos;
