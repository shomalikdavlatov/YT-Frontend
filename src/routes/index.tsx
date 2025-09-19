import { createBrowserRouter } from "react-router-dom";
import YouTubePage from "../pages/YouTubePage";
import VideoRoute from "../pages/VideoRoute";
import ShortsPage from "../pages/Shorts";
import VideoModal from "../components/VideoModal";

export const routes = createBrowserRouter([
  {
    path: "/",
    element: <YouTubePage />,
  },
  {
    path: "/video/:videoId/:id",
    element: <VideoRoute />,
  },
  {
    path: "/shorts/:shortId?/:id?",
    element: <ShortsPage />,
  },
  {
    path: "/channel",
    element: <VideoModal />,
  },
]);
