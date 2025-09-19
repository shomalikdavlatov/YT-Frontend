import React from "react";

const Skeleton = () => {
  return (
    <section className="w-[360px]">
      <div className="relative w-full h-[202px] rounded-[12px] overflow-hidden cursor-pointer bg-[gray] skeleton"></div>
      <div className="pt-[12px] max-h-[100px]">
        <div className="flex gap-3 items-start max-h-[36px]">
          <div className="w-[36px] h-[36px] rounded-[50%] bg-[gray] skeleton"></div>
          <div className="w-[287px] h-[20px] font-medium text-[#0F0F0F] rounded-[10px] bg-[gray] skeleton"></div>
        </div>
        <div className="ml-[48px] w-[287px] h-[20px] bg-[gray] rounded-[10px] text-[14px] text-[#606060] font-normal skeleton"></div>
      </div>
    </section>
  );
};

export default Skeleton;
