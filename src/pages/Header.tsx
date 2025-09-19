import { RxHamburgerMenu } from "react-icons/rx";
import Icon from "../components/ui/Icon";
import { Link } from "react-router-dom";
import { useUserStore, type User } from "../zustand/userStore";
import { useEffect, useState } from "react";
import { useGetMe } from "../hooks/requests/useGetMe";
import { AiOutlinePlus } from "react-icons/ai";

interface HeaderProps {
  onMenuClick: () => void;
}

const Header = ({ onMenuClick }: HeaderProps) => {
  const { data, isFetching, isLoading, isSuccess } = useGetMe();
  const [userData, setUserData] = useState<User>();
  const { getUser, setUser } = useUserStore();
  // console.log(userData);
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
      setUserData(null);
      setUser(null);
    }
  };
  return (
    <header className="sticky top-0 h-[91px] z-50 bg-[white]">
      <div className="my-con py-[8px] flex items-center justify-between">
        <div className="flex items-center gap-[24px]">
          <button onClick={onMenuClick}>
            <RxHamburgerMenu />
          </button>
          <Link to={"/"}>
            <span className="flex items-center gap-[2px] text-[#212121] font-bold text-[22px]">
              <Icon.youTube /> YouTube
            </span>
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center">
            <input
              type="text"
              placeholder="Search"
              className="w-[540px] text-[#d3d3d3] outline-none active:border-[#065FD4] hover:border-[#065FD4] text-[16px] font-normal placeholder:text-[#d3d3d3] border border-[#d3d3d3] h-[40px] p-[10px_4px_11px_17px] rounded-[40px_0px_0px_40px]"
            />
            <button className="w-[64px] h-[40px] flex items-center justify-center border border-[#d3d3d3] bg-[#f8f8f8] rounded-[0_40px_40px_0]">
              <Icon.searchIcon />
            </button>
          </div>
          <div className="">
            <Icon.voice />
          </div>
        </div>
        <div className="flex items-center gap-[22px]">
          <Link to={"/channel"}>
            <div className="flex items-center justify-center text-[black] gap-2 bg-[#f2f2f2] rounded-[15px] w-[90px] py-[3px] hover:bg-gray-200">
              <AiOutlinePlus /> Create
            </div>
          </Link>
          {userData === null ? (
            <>
              <Icon.settings />
              <Link
                onClick={handleClick}
                to={"http://localhost:4000/api/auth/google/callback"}
              >
                <div className="w-[103px] h-[36px] flex items-center justify-center gap-1.5 font-medium text-[#065FD4] text-[14px] rounded-[18px] border border-[#d3d3d3]">
                  <Icon.profile />
                  Sign In
                </div>
              </Link>
            </>
          ) : (
            <Link to={"/"}>
              <div className="w-[36px] h-[36px] text-white font-bold text-[18px] bg-[purple] rounded-[50%] flex items-center justify-center">
                {userData?.username.split("")[0]}
              </div>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
