import { useEffect, useState } from "react";
import VideoPoster from "../components/VideoPoster";
import ShortPoster from "../components/ShortPoster";
import Button from "../components/ui/Button";
import useGetVideos from "../hooks/requests/useGetVideos";
import useGetShorts from "../hooks/requests/useGetShorts";
import Skeleton from "../components/Skeleton";

const HomePage = () => {
  const defaultData = [1, 12, 3, 3, 4, 4, 4, 5, 6];
  const [page, setPage] = useState(1);
  const [videos, setVideos] = useState<any[]>([]);
  const [shorts, setShorts] = useState<any[]>([]);
  const [feed, setFeed] = useState<any[]>([]);
  const [firstPageVideos, setFirstPageVideos] = useState<any[]>([]);
  const [firstPageShorts, setFirstPageShorts] = useState<any[]>([]);
  const [activeCategory, setActiveCategory] = useState("all");

  const {
    data,
    isSuccess,
    isLoading: videoLoading,
  } = useGetVideos(page, activeCategory, 3);
  const {
    data: shortsData,
    isSuccess: shortSuccess,
    isLoading: shortLoading,
  } = useGetShorts(page, activeCategory, 5);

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

  const formatDuration = (seconds: number): string => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return [hrs, mins, secs].map((v) => String(v).padStart(2, "0")).join(":");
  };

  useEffect(() => {
    if (isSuccess && shortSuccess && data && shortsData) {
      if (page === 1) {
        setVideos(data.data);
        setShorts(shortsData.data);
        setFirstPageVideos(data.data);
        setFirstPageShorts(shortsData.data);
        setFeed([
          { type: "videos", items: data.data },
          { type: "shorts", items: shortsData.data },
        ]);
      } else {
        const newVideos = data.data;
        const newShorts = shortsData.data;

        let finalVideos = [...newVideos];
        let finalShorts = [...newShorts];

        if (finalVideos.length < 3 && firstPageVideos.length > 0) {
          const need = 3 - finalVideos.length;
          finalVideos = [...finalVideos, ...firstPageVideos.slice(0, need)];
        }

        if (finalShorts.length < 5 && firstPageShorts.length > 0) {
          const need = 5 - finalShorts.length;
          finalShorts = [...finalShorts, ...firstPageShorts.slice(0, need)];
        }

        setVideos((prev) => [...prev, ...finalVideos]);
        setShorts((prev) => [...prev, ...finalShorts]);
        setFeed((prev) => [
          ...prev,
          { type: "videos", items: finalVideos },
          { type: "shorts", items: finalShorts },
        ]);
      }
    }
  }, [data, shortsData, isSuccess, shortSuccess, page]);

  useEffect(() => {
    const onScroll = () => {
      if (
        window.innerHeight + window.scrollY >=
        document.body.offsetHeight - 200
      ) {
        if (
          data?.pagination?.hasNextPage ||
          shortsData?.pagination?.hasNextPage
        ) {
          setPage((prev) => prev + 1);
        }
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [data, shortsData]);

  const handleCategory = (cat: string) => {
    setActiveCategory(cat);
    setPage(1);
    setVideos([]);
    setShorts([]);
    setFeed([]);
  };

  return (
    <section className="">
      <div className="flex items-start gap-3 h-[56px] sticky top-[91px] z-50 bg-white">
        {buttons.map((btn) => (
          <Button
            key={btn}
            value={btn}
            variant={activeCategory === btn ? "black" : "white"}
            onClick={() => handleCategory(btn)}
          >
            {btn}
          </Button>
        ))}
      </div>

      {!videoLoading && !shortLoading ? (
        <div>
          {feed.map((block, index) =>
            block.type === "videos" ? (
              <div
                key={`videos-${index}`}
                className="grid grid-cols-3 gap-y-[40px] w-[1148px] mt-[24px]"
              >
                {block.items.map((video: any) => (
                  <VideoPoster
                    key={video.id}
                    variant="column"
                    ago={video.createdAt}
                    channelName={video.author.username}
                    channelIage_url={
                      video.author.channelBanner
                        ? video.author.channelBanner
                        : null
                    }
                    poster_url={video.posterUrl}
                    time={formatDuration(video.duration)}
                    title={video.title}
                    views={video.viewsCount.toString()}
                    videoId={video.videoUrl}
                    videoDataId={video.id}
                  />
                ))}
              </div>
            ) : (
              <div
                key={`shorts-${index}`}
                className="grid grid-cols-5 gap-y-[40px] w-[1148px] mt-[24px]"
              >
                {block.items.map((video: any) => (
                  <ShortPoster
                    key={video.id}
                    poster_url={video.posterUrl}
                    title={video.title}
                    views={video.viewsCount.toString()}
                    videoId={video.videoUrl}
                    videoDataId={video.id}
                  />
                ))}
              </div>
            )
          )}
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-y-3">
          {defaultData.map((val, ind) => {
            return <Skeleton />;
          })}
        </div>
      )}
    </section>
  );
};

export default HomePage;
