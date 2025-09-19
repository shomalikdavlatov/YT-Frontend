import { useMutation } from "@tanstack/react-query";
import { api } from "../../config/axios";

export const useLike = () => {
  return useMutation({
    mutationKey: ["like"],
    mutationFn: (videoId: string) => {
      console.log("likeee");
      const data = api.post(`videos/${videoId}/like`);
      console.log(data);
      return data;
    },
  });
};


export const useRemoveLike = () => {
  return useMutation({
    mutationKey: ["remove-like"],
    mutationFn: async (videoId: string) => {
      return await api.delete(`/videos/${videoId}/like`);
    },
  });
};

export const useDislike = () => {
  return useMutation({
    mutationKey: ["dislike"],
    mutationFn: async (videoId: string) => {
      return await api.post(`/videos/${videoId}/dislike`);
    },
  });
};
