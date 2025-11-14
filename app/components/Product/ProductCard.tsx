"use client";

import React from "react";
import { useRouter } from "next/navigation";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "@/store/slices/cartSlice";
import { getFullImageUrl } from "@/utils/constants";
import toast from "react-hot-toast";

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
}

interface Props {
  product: Product;
}

const ProductCard: React.FC<Props> = ({ product }) => {
  const router = useRouter();
  const dispatch = useDispatch();

  const cartItems = useSelector((state: any) => state?.cart?.items || []);
  const isAdded = cartItems.some((item: any) => item.id === product.id);

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch(addToCart(product));
    toast.success("Item added to cart");
  };

  return (
    <div
      onClick={() => router.push(`/product/${product.id}`)}
      className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer border border-gray-200 overflow-hidden flex flex-col"
    >
      <div className="relative w-full h-52 bg-gray-100">
        <img
          src={getFullImageUrl(product?.images?.[0]?.imageDetails?.path)}
          alt={product.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>

      <div className="flex flex-col flex-grow p-4 justify-between">
        <div>
          <h3 className="text-gray-900 font-semibold text-lg mb-1 truncate">
            {product.name}
          </h3>
          <p className="text-blue-600 font-bold text-md">₹{product.price}</p>
        </div>

        <button
          onClick={handleAdd}
          className={
            "mt-4 flex items-center justify-center gap-2 py-2 rounded-lg font-medium transition-colors bg-blue-600 text-white hover:bg-blue-700"
          }
        >
          <ShoppingCartIcon size={18} />
          {isAdded ? "Item Added in Cart" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
