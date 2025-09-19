import React from "react";
import { FaUserCircle } from "react-icons/fa";
import { timeAgo } from "../utils/timeAgo";

interface CommentProps {
  username: string;
  avatarUrl?: string;
  createdAt: string;
  text: string;
}

const Comment: React.FC<CommentProps> = ({
  username,
  avatarUrl,
  createdAt,
  text,
}) => {
  return (
    <div className="flex items-start gap-3">
      <div className="w-[40px] h-[40px]">
        {avatarUrl ? (
          <img
            src={avatarUrl}
            alt={username}
            className="w-10 h-10 rounded-full object-cover"
          />
        ) : (
          <FaUserCircle className="w-10 h-10 text-gray-400" />
        )}
      </div>
      <div>
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-[#0F0F0F]">
            @{username}
          </span>
          <span className="text-xs text-[#606060]">{timeAgo(createdAt)}</span>
        </div>
        <p className="text-sm text-[#0F0F0F] mt-1">{text}</p>
      </div>
    </div>
  );
};

export default Comment;
