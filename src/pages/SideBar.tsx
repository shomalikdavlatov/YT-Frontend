import { useEffect, useState } from "react";
import { AiFillHome } from "react-icons/ai";
import {
  MdHistory,
  MdOutlineSubscriptions,
  MdVideoLibrary,
} from "react-icons/md";
import { SiYoutubeshorts } from "react-icons/si";
import Icon from "../components/ui/Icon";
import { useGetMe } from "../hooks/requests/useGetMe";
import { useUserStore, type User } from "../zustand/userStore";

interface SideBarProps {
  isOpen: boolean;
  activePage: string;
  setActivePage: (page: string) => void;
}

const menuItems = [
  { key: "home", label: "Home", icon: <AiFillHome size={22} /> },
  { key: "shorts", label: "Shorts", icon: <SiYoutubeshorts size={22} /> },
  {
    key: "subscriptions",
    label: "Subscriptions",
    icon: <MdOutlineSubscriptions size={22} />,
  },
];

const menuItems2 = [
  { key: "library", label: "Library", icon: <MdVideoLibrary size={22} /> },
  { key: "history", label: "History", icon: <MdHistory size={22} /> },
];

const Explore = [
  { key: "trending", label: "Trending", icon: <Icon.trending /> },
  { key: "shopping", label: "Shopping", icon: <Icon.shopping /> },
  { key: "music", label: "Music", icon: <Icon.music /> },
  { key: "movies", label: "Movies & TV", icon: <Icon.movies /> },
  { key: "live", label: "Live", icon: <Icon.live /> },
  { key: "gaming", label: "Gaming", icon: <Icon.gaming /> },
];

const SideBar = ({ isOpen, activePage, setActivePage }: SideBarProps) => {
  const { data, isFetching, isLoading, isSuccess } = useGetMe();
  const [userData, setUserData] = useState<User>();
  const { getUser, setUser } = useUserStore();
  console.log(userData);
  useEffect(() => {
    const data = getUser();
    setUserData(data);
  }, []);
  const handleClick = () => {
    console.log("bosildi");
    if (data) {
      setUserData(data);
      setUser(data);
    } else {
      setUserData(null)
      setUser(null)
    }
  };

  return (
    <aside
      className={`h-[calc(100vh-91px)] sticky left-0 top-[91px] pl-[12px] bg-white ${
        isOpen ? "w-[240px]" : "w-[70px]"
      }`}
    >
      <ul
        className={`flex flex-col items-start ${
          isOpen ? "w-[204px]" : "w-[70px]"
        }`}
      >
        {isOpen ? (
          <>
            {menuItems.map((item) => (
              <li
                key={item.key}
                onClick={() => setActivePage(item.key)}
                className={`flex w-[100%] h-[40px] text-[#0F0F0F] text-[14px] items-center gap-[24px] justify-start rounded-[10px] cursor-pointer ${
                  activePage === item.key ? "bg-[#f2f2f2] font-medium" : ""
                } ${isOpen ? "pl-[12px]" : "flex items-center justify-center"}`}
              >
                {item.icon}
                {isOpen && (
                  <span className="text-[14px] font-medium text-[#0F0F0F]">
                    {item.label}
                  </span>
                )}
              </li>
            ))}
            <div className="w-[220px] h-[1.5px] bg-[#f2f2f2] mt-[10px] mb-[10px]"></div>
            {menuItems2.map((item) => (
              <li
                key={item.key}
                onClick={() => setActivePage(item.key)}
                className={`flex w-[100%] h-[40px] text-[#0F0F0F] text-[14px] items-center gap-[24px] justify-start rounded-[10px] cursor-pointer ${
                  activePage === item.key ? "bg-[#f2f2f2] font-medium" : ""
                } ${isOpen ? "pl-[12px]" : "flex items-center justify-center"}`}
              >
                {item.icon}
                {isOpen && (
                  <span className="text-[14px] font-medium text-[#0F0F0F]">
                    {item.label}
                  </span>
                )}
              </li>
            ))}
            {!userData && (
              <>
                <div className="w-[220px] h-[1.5px] bg-[#f2f2f2] mt-[10px]"></div>
                <h3 className="mt-[10px] ml-[12px] text-[14px] font-normal text-[#0F0F0F]">
                  Sign in to like videos, comment, and subscribe.
                </h3>
                <div onClick={handleClick} className="ml-[12px] mt-[10px] w-[103px] h-[36px] flex items-center justify-center gap-1.5 font-medium text-[#065FD4] text-[14px] rounded-[18px] border border-[#d3d3d3]">
                  <Icon.profile />
                  Sign In
                </div>
              </>
            )}
            <div className="w-[220px] h-[1.5px] bg-[#f2f2f2] mt-[10px]"></div>
            <h3 className="mt-[8px] mb-[4px] text-[16px] font-normal text-[#0F0F0F]">
              Explore
            </h3>
            {Explore.map((item) => (
              <li
                key={item.key}
                onClick={() => setActivePage(item.key)}
                className={`flex w-[100%] h-[40px] text-[#0F0F0F] text-[14px] items-center gap-[24px] justify-start rounded-[10px] cursor-pointer ${
                  activePage === item.key ? "bg-[#f2f2f2] font-medium" : ""
                } ${isOpen ? "pl-[12px]" : "flex items-center justify-center"}`}
              >
                {item.icon}
                {isOpen && (
                  <span className="text-[14px] font-medium text-[#0F0F0F]">
                    {item.label}
                  </span>
                )}
              </li>
            ))}
          </>
        ) : (
          <>
            {menuItems.map((item) => (
              <li
                key={item.key}
                onClick={() => setActivePage(item.key)}
                className={`flex w-[100%] h-[40px] text-[#0F0F0F] text-[14px] rounded-[10px] cursor-pointer ${
                  activePage === item.key ? "bg-[#f2f2f2] font-medium" : ""
                } ${
                  isOpen
                    ? "pl-[12px]"
                    : "flex flex-col h-[60px] gap-0 justify-center items-center"
                }`}
              >
                {item.icon}
                {
                  <span className="text-[10px] font-normal text-[#0F0F0F]">
                    {item.label}
                  </span>
                }
              </li>
            ))}
            {menuItems2.map((item) => (
              <li
                key={item.key}
                onClick={() => setActivePage(item.key)}
                className={`flex w-[100%] h-[40px] text-[#0F0F0F] text-[14px] rounded-[10px] cursor-pointer ${
                  activePage === item.key ? "bg-[#f2f2f2] font-medium" : ""
                } ${
                  isOpen
                    ? "pl-[12px]"
                    : "flex flex-col h-[60px] gap-0 items-center justify-center"
                }`}
              >
                {item.icon}
                {
                  <span className="text-[10px] font-normal text-[#0F0F0F]">
                    {item.label}
                  </span>
                }
              </li>
            ))}
          </>
        )}
      </ul>
    </aside>
  );
};

export default SideBar;
