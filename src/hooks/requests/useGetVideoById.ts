import { useQuery } from "@tanstack/react-query";
import { api } from "../../config/axios";

const useGetVideoById = (id: string | undefined) => {
  return useQuery({
    queryKey: ["videoDataDetail", id],
    queryFn: async () => {
      if (!id) return null;
      const res = await api.get(`/videos/video/${id}`);
      return res.data;
    },
    enabled: !!id,
  });
};

export default useGetVideoById;
