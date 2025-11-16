import React from "react";
import food_card from "@/assets/imgs/food.svg";

const FoodCards = () => {
  return (
    <>
      <div className="flex justify-center gap-[58px]">
        <div className="border rounded-2xl max-w-[168px]">
          <img src={food_card} className="w-full p-4" alt="" />
          <h2 className="text-[#486BC7] text-[18px] text-left p-4">
            Healthy Food
          </h2>
          <p className="text-[14px] text-[#2E3F53] text-left p-4">
            Easy to enjoy, easy to prepare. Healthy as could be. Perfect for
            quick snack while watching Netflix.{" "}
          </p>
        </div>
        <div className="border rounded-2xl max-w-[168px]">
          <img src={food_card} className="w-full p-4" alt="" />
          <h2 className="text-[#486BC7] text-[18px] text-left p-4">
            Healthy Food
          </h2>
          <p className="text-[14px] text-[#2E3F53] text-left p-4">
            Easy to enjoy, easy to prepare. Healthy as could be. Perfect for
            quick snack while watching Netflix.{" "}
          </p>
        </div>
        <div className="border rounded-2xl max-w-[168px]">
          <img src={food_card} className="w-full p-4" alt="" />
          <h2 className="text-[#486BC7] text-[18px] text-left p-4">
            Healthy Food
          </h2>
          <p className="text-[14px] text-[#2E3F53] text-left p-4">
            Easy to enjoy, easy to prepare. Healthy as could be. Perfect for
            quick snack while watching Netflix.{" "}
          </p>
        </div>
      </div>
    </>
  );
};

export default FoodCards;
