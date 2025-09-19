import React, { useRef, useState } from "react";
import { useShortVideo, useUploadVideo } from "../hooks/requests/useUploadVideo";

const UploadVideo = () => {
  const [shortsFile, setShortsFile] = useState<File | null>(null);
  const [videoFile, setVideoFile] = useState<File | null>(null);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("music");

  const shortsRef = useRef<HTMLInputElement | null>(null);
  const videoRef = useRef<HTMLInputElement | null>(null);

  const { mutate: uploadVideo, isPending: isVideoPending } = useUploadVideo();
  const { mutate: uploadShort, isPending: isShortPending } = useShortVideo();

  const buttons = [
    "music",
    "news",
    "chilloutmusic",
    "gaming",
    "gameshows",
    "comedy",
    "movie",
  ];

  const fileToPreview = (file: File | null) =>
    file ? URL.createObjectURL(file) : undefined;

  const handleShortsSelect = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const file = files[0];
    if (!file.type.startsWith("video/")) {
      alert("Faqat video fayl tanlang.");
      return;
    }
    setShortsFile(file);
    setVideoFile(null);
  };

  const handleVideoSelect = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const file = files[0];
    if (!file.type.startsWith("video/")) {
      alert("Faqat video fayl tanlang.");
      return;
    }
    setVideoFile(file);
    setShortsFile(null);
  };

  const clearFiles = () => {
    setShortsFile(null);
    setVideoFile(null);
    setTitle("");
    setDescription("");
    setCategory("music");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shortsFile && !videoFile) {
      alert("Iltimos fayl tanlang.");
      return;
    }

    const payload = { title, description, category, video: shortsFile || videoFile! };

    if (shortsFile) {
      uploadShort(payload, {
        onSuccess: () => {
          alert("Shorts yuklandi!");
          clearFiles();
        },
        onError: () => alert("Shorts yuklashda xatolik!"),
      });
    } else if (videoFile) {
      uploadVideo(payload, {
        onSuccess: () => {
          alert("✅ Video yuklandi!");
          clearFiles();
        },
        onError: () => alert("Video yuklashda xatolik!"),
      });
    }
  };

  return (
    <div className="bg-[#181818] flex items-center justify-center h-[100vh] text-white">
      <form
        onSubmit={handleSubmit}
        className="w-[800px] bg-[#282828] p-6 rounded-lg space-y-5"
      >
        <h2 className="text-xl font-semibold mb-6">🎥 Video yuklash</h2>

        <div>
          <label className="block mb-1 text-sm">Title</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Videoga title yozing"
            className="w-full rounded-md px-3 py-2 text-black outline-none"
          />
        </div>

        <div>
          <label className="block mb-1 text-sm">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Videoga description yozing"
            className="w-full rounded-md px-3 py-2 text-black outline-none"
          />
        </div>

        <div>
          <label className="block mb-1 text-sm">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-md px-3 py-2 text-black outline-none"
          >
            {buttons.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div
            className="flex flex-col items-center border-2 border-dashed border-gray-500 rounded-lg p-6 cursor-pointer"
            onClick={() => shortsRef.current?.click()}
          >
            <input
              ref={shortsRef}
              type="file"
              accept="video/*"
              className="hidden"
              onChange={(e) => handleShortsSelect(e.target.files)}
            />
            {!shortsFile ? (
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 flex items-center justify-center bg-gray-700 rounded-full mb-2">
                  ⬆️
                </div>
                <p className="text-sm">Shorts yuklash</p>
              </div>
            ) : (
              <video
                src={fileToPreview(shortsFile)}
                className="w-full h-40 object-cover rounded"
                controls
              />
            )}
          </div>

          <div
            className="flex flex-col items-center border-2 border-dashed border-gray-500 rounded-lg p-6 cursor-pointer"
            onClick={() => videoRef.current?.click()}
          >
            <input
              ref={videoRef}
              type="file"
              accept="video/*"
              className="hidden"
              onChange={(e) => handleVideoSelect(e.target.files)}
            />
            {!videoFile ? (
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 flex items-center justify-center bg-gray-700 rounded-full mb-2">
                  ⬆️
                </div>
                <p className="text-sm">Video yuklash</p>
              </div>
            ) : (
              <video
                src={fileToPreview(videoFile)}
                className="w-full h-40 object-cover rounded"
                controls
              />
            )}
          </div>
        </div>

        <div className="flex justify-end gap-3 mt-6">
          <button
            type="button"
            onClick={clearFiles}
            className="px-4 py-2 bg-gray-600 rounded"
          >
            Tozalash
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 rounded disabled:opacity-50"
            disabled={(!shortsFile && !videoFile) || isVideoPending || isShortPending}
          >
            {isVideoPending || isShortPending ? "Yuklanmoqda..." : "Yuklash"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default UploadVideo;
