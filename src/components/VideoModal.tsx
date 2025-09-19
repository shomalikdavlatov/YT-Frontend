import { useRef, useState } from "react";
import { FaUserCircle } from "react-icons/fa";
import { useUpdateChannel } from "../hooks/requests/useAddChannel";
import { useUserStore } from "../zustand/userStore";
import UploadVideo from "./UploadVideo";

export default function UseRegister() {
  const [channelName, setChannelName] = useState("");
  const [description, setDesc] = useState("");
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const avatarRef = useRef<HTMLInputElement | null>(null);
  const { getUser, setUser, user } = useUserStore();
  const userData = getUser();
  const { mutate, isPending } = useUpdateChannel();

  const fileToPreview = (file: File | null) =>
    file ? URL.createObjectURL(file) : undefined;

  const handleFileSelect = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const file = files[0];
    if (!file.type.startsWith("image/")) {
      alert("Iltimos faqat rasm (image) formatini tanlang.");
      return;
    }
    setAvatarFile(file);
  };

  const clearFile = () => {
    setAvatarFile(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutate(
      { channelName, channelDescription: description, avatar: avatarFile },
      {
        onSuccess: () => {
          alert("✅ Kanal muvaffaqiyatli yangilandi!");
        },
        onError: () => {
          alert("❌ Xatolik: kanalni yangilab bo‘lmadi.");
        },
      }
    );
  };

  return !userData?.channelName || userData?.channelName === "" ? (
    <div className="bg-[#282828] flex items-center justify-center h-[100vh]">
      <form onSubmit={handleSubmit} className="space-y-6 text-[white]">
        <div className="flex flex-col items-center">
          <div
            className="w-28 h-28 rounded-full bg-gray-100 border flex items-center justify-center overflow-hidden cursor-pointer"
            onClick={() => avatarRef.current?.click()}
          >
            {avatarFile ? (
              <img
                src={fileToPreview(avatarFile)}
                alt="avatar preview"
                className="object-cover w-full h-full"
              />
            ) : (
              <FaUserCircle className="w-[100%] h-[100%]" />
            )}
          </div>
          <input
            ref={avatarRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => handleFileSelect(e.target.files)}
          />
          {avatarFile && (
            <div className="mt-2 flex gap-2">
              <button
                type="button"
                onClick={clearFile}
                className="text-sm px-2 py-1 rounded bg-red-100 text-black"
              >
                O‘chirish
              </button>
            </div>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium">ChannelName</label>
          <input
            value={channelName}
            onChange={(e) => setChannelName(e.target.value)}
            placeholder="ChannelName"
            className="mt-1 block w-full text-[#282828] rounded-md border px-3 py-2 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Description</label>
          <input
            value={description}
            onChange={(e) => setDesc(e.target.value)}
            placeholder="Description"
            className="mt-1 block text-[#282828] w-full rounded-md border px-3 py-2 outline-none"
          />
        </div>

        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={isPending}
            className="px-4 py-2 rounded bg-blue-600 text-white disabled:opacity-50"
          >
            {isPending ? "Loading..." : "Create Channel"}
          </button>
          <button
            type="button"
            className="px-4 py-2 rounded border"
            onClick={() => {
              setChannelName("");
              setDesc("");
              setAvatarFile(null);
            }}
          >
            Clear
          </button>
        </div>
      </form>
    </div>
  ) : (
    <UploadVideo />
  );
}
