import { useMutation } from "@tanstack/react-query";
import { api } from "../../config/axios";

export const useLike = () => {
  return useMutation({
    mutationKey: ["short-like"],
    mutationFn: (shortId: string) => {
      console.log("likeee");
      const data = api.post(`shorts/${shortId}/like`);
      console.log(data);
      return data;
    },
  });
};


export const useRemoveLike = () => {
  return useMutation({
    mutationKey: ["short-remove-like"],
    mutationFn: async (shortId: string) => {
      return await api.delete(`/shorts/${shortId}/like`);
    },
  });
};

export const useDislike = () => {
  return useMutation({
    mutationKey: ["short-dislike"],
    mutationFn: async (shortId: string) => {
      return await api.post(`/shorts/${shortId}/dislike`);
    },
  });
};
