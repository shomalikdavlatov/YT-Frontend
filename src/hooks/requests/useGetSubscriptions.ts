import { useQuery } from "@tanstack/react-query";
import { api } from "../../config/axios";

const useGetUserSubscriptions = () => {
  return useQuery({
    queryKey: ["subs-data"],
    queryFn: async () => {
      const res = await api.get(`/subscription/all`);
      console.log(res.data, "shushu");
      return res.data;
    },
    refetchOnWindowFocus: false,
    staleTime: 0,
  });
};

export default useGetUserSubscriptions;
