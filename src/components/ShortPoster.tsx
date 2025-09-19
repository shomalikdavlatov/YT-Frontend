import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

interface VideoPosterProps {
  poster_url?: string;
  title?: string;
  views: string;
  videoId: any;
  videoDataId: string;
}

const ShortPoster = ({
  title,
  views,
  poster_url,
  videoId,
  videoDataId,
}: VideoPosterProps) => {
  const [newId, setVideoId] = useState();
  const fileName = videoId.split("/")[3];
  const withoutExt = fileName.replace(".jpg", "");
  useEffect(() => {
    setVideoId(withoutExt);
  }, []);
  return (
    <section className="w-[220px]">
      <div className="relative w-full h-[300px] rounded-[12px] overflow-hidden">
        <Link to={`/shorts/${newId}/${videoDataId}`}>
          <img
            src={`http://localhost:4000${poster_url}`}
            alt={title}
            className="w-full h-full hover:opacity-70"
          />
        </Link>
      </div>

      <div className="pt-[12px] max-h-[100px]">
        <h4>{title}</h4>
        <p className="">{views} views</p>
      </div>
    </section>
  );
};

export default ShortPoster;
