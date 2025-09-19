import { useMutation } from "@tanstack/react-query";
import { api } from "../../config/axios";

interface ChannelUpdatePayload {
  channelName: string;
  channelDescription: string;
  avatar?: File;
}

export const useUpdateChannel = () => {
  return useMutation({
    mutationKey: ["update-channel"],
    mutationFn: async ({
      channelName,
      channelDescription,
      avatar,
    }: ChannelUpdatePayload) => {
      const formData = new FormData();
      formData.append("channelName", channelName);
      formData.append("channelDescription", channelDescription);

      if (avatar) {
        formData.append("avatar", avatar);
      }
      console.log(formData);
      return api.put(`/channels/me`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
    },
  });
};
