import React from "react";
import Skeleton from "@mui/material/Skeleton";

const ProductCardSkeleton = () => {
  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden flex flex-col h-full">
      {/* Image Skeleton */}
      <Skeleton variant="rectangular" width="100%" height={208} />

      <div className="p-4 flex flex-col justify-between flex-grow space-y-3">
        {/* Title */}
        <Skeleton variant="text" width="70%" height={24} />

        {/* Price */}
        <Skeleton variant="text" width="40%" height={20} />

        {/* Button */}
        <Skeleton
          variant="rectangular"
          height={40}
          width="100%"
          sx={{ borderRadius: "8px" }}
        />
      </div>
    </div>
  );
};

export default ProductCardSkeleton;
