import { useMutation } from "@tanstack/react-query";
import { api } from "../../config/axios";

interface VideoUpload {
  title: string;
  description: string;
  category: string;
  video: File;
}

export const useUploadVideo = () => {
  return useMutation({
    mutationKey: ["update-channel"],
    mutationFn: async ({
      title,
      description,
      category,
      video,
    }: VideoUpload) => {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("description", description);
      formData.append("category", category);

      if (video) {
        formData.append("video", video);
      }
      console.log(formData);
      return api.post(`/videos/upload`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
    },
  });
};

interface ShortUpload {
  title: string;
  description: string;
  category: string;
  video: File;
}

export const useShortVideo = () => {
  return useMutation({
    mutationKey: ["update-channel"],
    mutationFn: async ({
      title,
      description,
      category,
      video,
    }: ShortUpload) => {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("description", description);
      formData.append("category", category);

      if (video) {
        formData.append("video", video);
      }
      console.log(formData);
      return api.post(`/shorts/upload`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
    },
  });
};
