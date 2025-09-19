import { useMutation, useQuery } from "@tanstack/react-query";
import { api } from "../../config/axios";

export const useSubscribe = () => {
  return useMutation({
    mutationKey: ["subscribe"],
    mutationFn: (authorId: string) => {
      return api.post(`/channels/subscribe/${authorId}`);
    },
  });
};

export const useUnSubscribe = () => {
  return useMutation({
    mutationKey: ["un-subscribe"],
    mutationFn: (authorId: string) => {
      return api.delete(`/channels/subscribe/${authorId}`);
    },
  });
};

export const useCheckSubscribe = (authorId: string) => {
  return useQuery({
    queryKey: ["check-subs", authorId],
    queryFn: async () => {
      const res = await api.get(`/channels/subscribe/${authorId}`);
      return res.data;
    },
    refetchOnWindowFocus: false,
    staleTime: 0,
  });
};
