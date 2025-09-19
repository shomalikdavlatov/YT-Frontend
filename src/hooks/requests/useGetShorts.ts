import { useQuery } from "@tanstack/react-query";
import { api } from "../../config/axios";

const useGetShorts = (page: number, category: string, limit: number) => {
  return useQuery({
    queryKey: ["shorts", page, category],
    queryFn: async () => {
      const res = await api.get(
        `/shorts/all?page=${page}&limit=${limit}&category=${category}`
      );
      console.log(res.data, "shorsssssss-daaatta");
      return res.data;
    },
    refetchOnWindowFocus: false,
    staleTime: 0,
  });
};

export default useGetShorts;
