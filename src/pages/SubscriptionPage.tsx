import useGetUserSubscriptions from "../hooks/requests/useGetSubscriptions";
import Skeleton from "../components/Skeleton";
import VideoPoster from "../components/VideoPoster";
import ShortPoster from "../components/ShortPoster";

const SubscriptionPage = () => {
  const { data, isLoading } = useGetUserSubscriptions();

  if (isLoading) return <Skeleton />;

  return (
    <section>
      <h2 className="text-xl font-bold mb-4">Subscription Videos</h2>
      <div className="grid grid-cols-3 gap-4 w-[1148px]">
        {data?.data?.map((channel: any) =>
          channel.videos.map((val: any) => (
            <VideoPoster
              key={val.id}
              ago={val.createdAt}
              channelName={val.author?.username}
              time={val.duration}
              variant="column"
              videoDataId={val.id}
              videoId={val.videoUrl}
              views={val.viewsCount}
              title={val.title}
              poster_url={val.posterUrl}
            />
          ))
        )}
      </div>

      <h2 className="text-xl font-bold my-6">Subscription Shorts</h2>
      <div className="grid grid-cols-5 gap-4 w-[1148px]">
        {data?.data?.map((channel: any) =>
          channel.shorts.map((val: any) => (
            <ShortPoster
              videoDataId={val.id}
              videoId={val.videoUrl}
              views={val.viewsCount}
              poster_url={val.posterUrl}
                  title={val.title}
            />
          ))
        )}
      </div>
    </section>
  );
};

export default SubscriptionPage;
