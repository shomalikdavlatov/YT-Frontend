import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useLike, useRemoveLike, useDislike } from "../hooks/requests/useLike";
import {
  useSubscribe,
  useUnSubscribe,
  useCheckSubscribe,
} from "../hooks/requests/useSubscribe";
import useGetShorts from "../hooks/requests/useGetShorts";
import { FaThumbsUp, FaThumbsDown, FaUserCircle } from "react-icons/fa";

const ShortsPage = () => {
  const { shortId } = useParams<{ shortId?: string }>();

  const [activeIndex, setActiveIndex] = useState(0);
  const [videoUrl, setVideoUrl] = useState("");
  const [liked, setLiked] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const { data: shortsData, isSuccess } = useGetShorts(1, "all", 10);

  const likeMutation = useLike();
  const removeLikeMutation = useRemoveLike();
  const dislikeMutation = useDislike();
  const subscribeMutation = useSubscribe();
  const unSubscribeMutation = useUnSubscribe();

  const activeShort =
    isSuccess && shortsData?.data?.length > 0
      ? shortsData.data[activeIndex]
      : null;

  const getStreamUrl = (short: any) => {
    if (!short) return "";
    if (shortId) {
      return `http://localhost:4000/api/shorts/watch/${shortId}?t=${Date.now()}`;
    }
    const fileName = short.videoUrl.split("/").pop();
    const videoId = fileName?.replace(".mp4", "").replace(".jpg", "");
    return `http://localhost:4000/api/shorts/watch/${videoId}?t=${Date.now()}`;
  };

  useEffect(() => {
    if (activeShort) {
      setVideoUrl(getStreamUrl(activeShort));
    }
  }, [shortId, activeIndex, isSuccess]);

  const { data: checkSubData, refetch: refetchSub } = useCheckSubscribe(
    activeShort?.author?.id
  );

  useEffect(() => {
    setSubscribed(!!checkSubData?.subscribed);
  }, [checkSubData]);

  const handleLike = async () => {
    if (!activeShort) return;
    if (liked) {
      await removeLikeMutation.mutateAsync(activeShort.id);
      setLiked(false);
    } else {
      await likeMutation.mutateAsync(activeShort.id);
      setLiked(true);
    }
  };

  const handleDislike = async () => {
    if (!activeShort) return;
    await dislikeMutation.mutateAsync(activeShort.id);
    setLiked(false);
  };

  const handleSubscribe = async () => {
    if (!activeShort?.author?.id) return;
    if (subscribed) {
      await unSubscribeMutation.mutateAsync(activeShort.author.id);
      setSubscribed(false);
    } else {
      await subscribeMutation.mutateAsync(activeShort.author.id);
      setSubscribed(true);
    }
    await refetchSub();
  };

  const handleNext = () => {
    if (!shortsData?.data) return;
    setActiveIndex((prev) => (prev + 1) % shortsData.data.length);
  };

  const handlePrev = () => {
    if (!shortsData?.data) return;
    setActiveIndex((prev) =>
      prev === 0 ? shortsData.data.length - 1 : prev - 1
    );
  };

  if (!activeShort) return <p>Loading...</p>;

  return (
    <div className="flex justify-center items-center h-screen bg-black text-white">
      <div className="relative w-[400px] h-[700px] bg-black">
        <video
          key={videoUrl}
          src={videoUrl}
          autoPlay
          controls
          loop
          className="w-full h-full object-cover rounded-2xl"
        />
        <div className="absolute bottom-6 left-4">
          <h3 className="text-lg font-semibold">{activeShort.title}</h3>
          <p className="text-sm text-gray-300">
            {activeShort.viewsCount} views • {activeShort.likes?.length} likes
          </p>
        </div>

        <div className="absolute top-4 left-4 flex items-center gap-2">
          {activeShort.author?.channelBanner ? (
            <img
              src={activeShort.author.channelBanner}
              alt="channel"
              className="w-10 h-10 rounded-full"
            />
          ) : (
            <FaUserCircle className="w-10 h-10" />
          )}
          <button
            onClick={handleSubscribe}
            className={`px-3 py-1 rounded-full ${
              subscribed ? "bg-gray-200 text-black" : "bg-red-600 text-white"
            }`}
          >
            {subscribed ? "Unsubscribe" : "Subscribe"}
          </button>
        </div>

        <div className="absolute bottom-6 right-4 flex flex-col gap-4">
          <button onClick={handleLike}>
            <FaThumbsUp
              className={`w-6 h-6 ${liked ? "text-blue-500" : "text-white"}`}
            />
          </button>
          <button onClick={handleDislike}>
            <FaThumbsDown className="w-6 h-6 text-white" />
          </button>
        </div>

        <button
          onClick={handlePrev}
          className="absolute w-[30px] h-[30px] bg-[gray] top-1/3 right-[-60px] text-white p-2 rounded-full flex items-center justify-center"
        >
          ↑
        </button>
        <button
          onClick={handleNext}
          className="absolute w-[30px] h-[30px] bg-[gray] top-1/2 right-[-60px] text-white p-2 rounded-full flex items-center justify-center"
        >
          ↓
        </button>
      </div>
    </div>
  );
};

export default ShortsPage;
