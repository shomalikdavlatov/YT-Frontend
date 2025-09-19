import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { FaThumbsUp, FaThumbsDown } from "react-icons/fa";
import VideoPoster from "../components/VideoPoster";
import useGetVideoById from "../hooks/requests/useGetVideoById";
import useGetVideos from "../hooks/requests/useGetVideos";
import { useLike, useRemoveLike } from "../hooks/requests/useLike";
import { timeAgo } from "../utils/timeAgo";
import Comment from "../components/Comment";
import useGetComments from "../hooks/requests/useGetComments";
import { useComment } from "../hooks/requests/useLeaveComment";
import { FaUserCircle } from "react-icons/fa";

import {
  useCheckSubscribe,
  useSubscribe,
  useUnSubscribe,
} from "../hooks/requests/useSubscribe";

const VideoPage = () => {
  const { videoId, id } = useParams<{ videoId: string; id: string }>();
  const [page, setPage] = useState(1);
  const [commentsData, setCommentsData] = useState<any[]>([]);
  const [activeCategory, setActiveCategory] = useState("all");
  const [active, setActive] = useState(false);
  const [comment, setComment] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [liked, setLiked] = useState(false);
  const [loadingLike, setLoadingLike] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const { data: video, isLoading, refetch } = useGetVideoById(id);
  const { data: related, isSuccess } = useGetVideos(1, "all", 10);
  const { data: commentData, isSuccess: commentSuccess } = useGetComments(
    id,
    page,
    5
  );
  const commentMutation = useComment();
  const subscribeMutation = useSubscribe();
  const unSubscribeMutation = useUnSubscribe();
  const { data: checkSubData, refetch: refetchSub } = useCheckSubscribe(
    video?.author?.id
  );
  useEffect(() => {
    console.log(checkSubData, "shuuuu");
    if (checkSubData?.subscribed === false) {
      console.log("keldi");
      setSubscribed(false);
    } else {
      setSubscribed(true);
    }
  }, [checkSubData]);

  const handleSubscribe = async () => {
    console.log("bosildi");
    if (!video?.author?.id) return;

    try {
      if (subscribed) {
        await unSubscribeMutation.mutateAsync(video.author.id);
        setSubscribed(false);
      } else {
        await subscribeMutation.mutateAsync(video.author.id);
        setSubscribed(true);
      }
      await refetchSub();
      await refetch();
    } catch (err) {
      console.error("Subscribe action failed:", err);
    }
  };
  const handleAddComment = async () => {
    if (!id || !comment.trim()) return;

    try {
      await commentMutation.mutateAsync({ videoId: id, content: comment });
      setComment("");
      setActive(false);
      await refetch();
    } catch (err) {
      console.error("Failed to add comment:", err);
    }
  };
  const buttons = [
    "all",
    "music",
    "news",
    "chilloutmusic",
    "gaming",
    "gameshows",
    "comedy",
    "movie",
  ];

  useEffect(() => {
    if (commentSuccess && commentData) {
      if (page === 1) {
        setCommentsData(commentData?.comments);
      } else {
        setCommentsData((prev) => [...prev, ...commentData?.comments]);
      }
    }
  }, [commentData, commentSuccess, page]);

  useEffect(() => {
    const onScroll = () => {
      if (
        window.innerHeight + window.scrollY >=
        document.body.offsetHeight - 200
      ) {
        if (commentData?.hasMore) {
          setPage((prev) => prev + 1);
        }
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [commentData]);

  const handleCancel = () => {
    setComment("");
    setActive(false);
  };

  const likeMutation = useLike();
  const removeLikeMutation = useRemoveLike();

  useEffect(() => {
    if (id) {
      setVideoUrl(
        `http://localhost:4000/api/videos/watch/${videoId}?quality=720`
      );
    }
  }, [id, videoId]);

  useEffect(() => {
    if (video?.isLikedByMe) setLiked(true);
    else {
      const userIdOfMe = (window as any).__CURRENT_USER_ID;
      if (userIdOfMe && Array.isArray(video?.likes)) {
        const found = video.likes.some((l: any) => l.userId === userIdOfMe);
        setLiked(Boolean(found));
      } else {
        setLiked(false);
      }
    }
  }, [video]);

  const handleLike = async () => {
    if (!id) return;
    if (loadingLike) return;
    setLoadingLike(true);

    try {
      if (liked) {
        await removeLikeMutation.mutateAsync(id);
        setLiked(false);
        await refetch();
      } else {
        await likeMutation.mutateAsync(id);
        setLiked(true);
        await refetch();
      }
      await refetch();
    } catch (err) {
      console.error("Like action failed:", err);
    } finally {
      setLoadingLike(false);
    }
  };

  const formatDuration = (seconds: number): string => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return [hrs, mins, secs].map((v) => String(v).padStart(2, "0")).join(":");
  };

  if (isLoading) return <p>Loading...</p>;
  if (!video) return <p>Video not found</p>;

  return (
    <section className="w-[90%] mx-auto">
      <div className="flex items-start gap-6">
        <div className="w-[1000px]">
          <video
            src={videoUrl}
            controls
            className="rounded-[10px] w-[100%] h-[483px] bg-[#EBEBEB] object-cover"
          >
            {video.title}
          </video>
          <h2 className="text-[18px] font-semibold text-[#0F0F0F] mt-[12px]">
            {video.title}
          </h2>

          <div className="flex items-center justify-between mt-[12px]">
            <div className="flex items-center h-[42px] gap-3">
              {video.author.channelBanner ? (
                <img
                  src={video.author.channelBanner}
                  alt=""
                  className="w-[40px] h-[40px] rounded-full"
                />
              ) : (
                <FaUserCircle className="w-[40px] h-[40px]" />
              )}
              <div className="flex flex-col">
                <h3 className="text-[16px] font-medium text-[#0F0F0F]">
                  {video.author.username}
                </h3>
                <p className="text-[12px] font-normal text-[#606060]">
                  {video.author.subscribers.length} subscribers
                </p>
              </div>
              <button
                onClick={handleSubscribe}
                disabled={
                  subscribeMutation.isPending || unSubscribeMutation.isPending
                }
                className={`py-[7px] px-[16px] rounded-[18px] ml-3 font-medium ${
                  subscribed
                    ? "bg-gray-200 text-black hover:bg-gray-300"
                    : "bg-[#0F0F0F] text-white hover:bg-gray-800"
                }`}
              >
                {subscribeMutation.isPending || unSubscribeMutation.isPending
                  ? "Loading..."
                  : subscribed
                  ? "Unsubscribe"
                  : "Subscribe"}
              </button>
            </div>
            <div>
              <div className="flex items-center rounded-[18px]">
                <button
                  onClick={handleLike}
                  disabled={loadingLike}
                  className={`flex items-center text-[14px] cursor-pointer bg-[#f2f2f2]  font-medium gap-1 rounded-l-[18px] pr-[16px] pl-[10px] h-[40px] 
                  `}
                >
                  <FaThumbsUp className="w-4 h-4" />
                  <span>{video.likes?.length}</span>
                </button>

                <div className="w-[1.5px] h-[40px] flex items-center bg-[#f2f2f2]">
                  <div className="h-[22px] w-[100%] bg-[#dadada]"></div>
                </div>

                <button className="w-[52px] flex items-center justify-center rounded-r-[18px] h-[40px] bg-[#f2f2f2] hover:bg-opacity-45 text-[#0F0F0F]">
                  <FaThumbsDown className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
          <div className="bg-[#f2f2f2] h-[104px] mt-[14px] p-[12px] rounded-[12px]">
            <h3 className="text-[#0F0F0F] text-[14px] font-medium">
              {video.viewsCount} views {timeAgo(video.createdAt)}
            </h3>
            <p>{video.description}</p>
          </div>
          <h1 className="text-[16px] font-normal mt-[24px]">
            {video.commentsCount} Comments
          </h1>
          <div className="w-full max-w-2xl flex gap-2 mt-[24px]">
            <div className="w-10 h-10 rounded-full bg-blue-300 flex items-center justify-center">
              <span className="text-white font-bold">U</span>
            </div>
            <div className="flex-1">
              <input
                type="text"
                placeholder="Add a comment..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                onFocus={() => setActive(true)}
                className={`w-full outline-none border-b transition-colors ${
                  active ? "border-black" : "border-gray-300"
                }`}
              />
              {active && (
                <div className="flex justify-end gap-2 mt-2">
                  <button
                    onClick={handleCancel}
                    className="px-4 py-1 text-sm rounded-full hover:bg-gray-200"
                  >
                    Cancel
                  </button>
                  <button
                    disabled={!comment.trim() || commentMutation.isPending}
                    onClick={handleAddComment}
                    className={`px-4 py-1 text-sm rounded-full text-white ${
                      comment.trim()
                        ? "bg-blue-600 hover:bg-blue-700"
                        : "bg-gray-300 cursor-not-allowed"
                    }`}
                  >
                    {commentMutation.isPending ? "Posting..." : "Comment"}
                  </button>
                </div>
              )}
            </div>
          </div>
          <div className="mt-[32px] flex flex-col gap-4">
            {commentsData.map((comm) => (
              <Comment
                createdAt={comm?.createdAt}
                text={comm?.content}
                username={comm?.author?.username}
                avatarUrl={comm?.author?.avatar ? comm?.author?.avatar : null}
              />
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          {isSuccess &&
            related?.data?.map((vid: any) => (
              <VideoPoster
                key={vid.id}
                variant="raw"
                ago={vid.createdAt}
                channelName={vid.author.username}
                channelIage_url={vid.author.channelBanner}
                poster_url={vid.posterUrl}
                time={formatDuration(vid.duration)}
                title={vid.title}
                views={vid.viewsCount.toString()}
                videoId={vid.videoUrl}
                videoDataId={vid.id}
              />
            ))}
        </div>
      </div>
    </section>
  );
};

export default VideoPage;
