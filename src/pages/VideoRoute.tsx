import { useState } from "react";
import Header from "./Header";
import HomePage from "./HomePage";
import SideBar from "./SideBar";
import Shorts from "./Shorts";
import YouTubePage from "./YouTubePage";
import { Navigate } from "react-router-dom";
import VideoPage from "./VideoPage";
import SubscriptionPage from "./SubscriptionPage";

const VideoRoute = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activePage, setActivePage] = useState("video");

  const renderPage = () => {
    switch (activePage) {
      case "video":
        return <VideoPage />;
      case "home":
        return <Navigate to={"/"} replace />;
      case "shorts":
        return <Navigate to={"/shorts"} replace />;
      case "subscriptions":
        return <SubscriptionPage />;
      case "library":
        return <div>Library Page</div>;
      case "history":
        return <div>History Page</div>;
      default:
        return <Navigate to={"/"} replace />;
    }
  };

  return (
    <>
      <Header onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)} />
      <div className="my-con">
        <div className="flex gap-[44px] relative">
          <div
            className={
              !isSidebarOpen ? "absolute ml-[-1000px]" : "absolute left-0 z-30"
            }
          >
            <SideBar
              isOpen={isSidebarOpen}
              activePage={activePage}
              setActivePage={setActivePage}
            />
          </div>
          <main className="">{renderPage()}</main>
        </div>
      </div>
    </>
  );
};

export default VideoRoute;
