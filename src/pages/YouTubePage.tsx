import { useState } from "react";
import Header from "./Header";
import HomePage from "./HomePage";
import SideBar from "./SideBar";
import Shorts from "./Shorts";
import ShortsWrapper from "./ShortsWrapper";
import { Navigate } from "react-router-dom";
import SubscriptionPage from "./SubscriptionPage";

const YouTubePage = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activePage, setActivePage] = useState("home");

  const renderPage = () => {
    switch (activePage) {
      case "home":
        return <HomePage />;
      case "shorts":
        return <Navigate to={"/shorts"} replace />;
      case "subscriptions":
        return <SubscriptionPage />;
      case "library":
        return <div>Library Page</div>;
      case "history":
        return <div>History Page</div>;
      default:
        return <HomePage />;
    }
  };

  return (
    <>
      <Header onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)} />
      <div className="my-con">
        <div className="flex gap-[44px]">
          <SideBar
            isOpen={isSidebarOpen}
            activePage={activePage}
            setActivePage={setActivePage}
          />
          <main className="flex-1">{renderPage()}</main>
        </div>
      </div>
    </>
  );
};

export default YouTubePage;
