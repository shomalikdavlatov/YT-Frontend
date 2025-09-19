import { useMutation } from "@tanstack/react-query";
import { api } from "../../config/axios";

interface CommentPayload {
  videoId: string;
  content: string;
}

export const useComment = () => {
  return useMutation({
    mutationKey: ["comment"],
    mutationFn: ({ videoId, content }: CommentPayload) => {
      return api.post(`/videos/${videoId}/comments`, { content });
    },
  });
};
