import React from "react";
import img_card from "@/assets/imgs/img_card.svg";

const Hello = () => {
  return (
    <>
      <div className="border rounded-2xl mx-auto max-w-[330px]">
        <div className="mb-[21px]">
          <img
            // className="rounded-tl-[16px] rounded-tr-[16px]"
            className="w-full h-auto rounded-t-2xl"
            src={img_card}
            alt=""
          />
        </div>
        <div className="text-left px-4">
          <div className="text-[#B0117D] font-normal text-3xl mb-4">
            Healthy Food
          </div>
          <div className="font-normal text-[14px] mb-4 ">
            Easy to enjoy, easy to prepare. Healthy as could be. Easy to enjoy,
            easy to prepare. Healthy as could be. Easy to enjoy, easy to
            prepare.{" "}
          </div>
        </div>
      </div>
    </>
  );
};

export default Hello;
