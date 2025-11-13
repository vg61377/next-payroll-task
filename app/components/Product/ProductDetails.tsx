"use client";

import React from "react";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";
import { getFullImageUrl } from "@/utils/constants";

interface Product {
  id: number;
  brand: string;
  name: string;
  category: { name: string };
  description: string;
  price: string;
  discount?: number;
  quantity: number;
  unit: string;
  images: { id: number; imageDetails: { path: string } }[];
  vendor: {
    type: string;
    userName: string;
    email: string;
    mobileNumber: string;
    organizationName: string;
    status: string;
    addressName: string;
    addressStreet: string;
    addressZipcode: string;
    addressState: string;
    addressCity: string;
    addressCountry: string;
  };
}

interface ProductDetailsProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
  onBuyNow?: (product: Product) => void;
}

const ProductDetails: React.FC<ProductDetailsProps> = ({
  product,
  onAddToCart,
  onBuyNow,
}) => {
  const price = parseFloat(product.price);
  const discountedPrice = product.discount
    ? price - price * (product.discount / 100)
    : price;

  return (
    <div className="w-full max-h-screen bg-gray-50 flex justify-center py-10 px-4">
      <div className="max-w-7xl w-full flex flex-col lg:flex-row gap-8">
        {/* Left - Images */}
        <div className="lg:w-1/2 flex flex-col gap-4">
          <div className="w-full h-[500px] bg-gray-100 overflow-hidden rounded-xl">
            <img
              src={getFullImageUrl(product.images?.[0]?.imageDetails?.path)}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-500"
            />
          </div>
          {/* Additional Images Carousel */}
          <div className="flex gap-4 overflow-x-auto">
            {product.images?.map((img) => (
              <div
                key={img.id}
                className="w-24 h-24 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0 cursor-pointer"
              >
                <img
                  src={getFullImageUrl(img.imageDetails.path)}
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Right - Product Info */}
        <div className="lg:w-1/2 flex flex-col gap-4">
          {/* Category & Brand */}
          <div className="flex flex-col gap-1 text-gray-500 text-sm">
            <span>Category: {product.category?.name}</span>
            <span>Brand: {product.brand}</span>
            <span>Vendor: {product.vendor.userName}</span>
          </div>

          {/* Product Name */}
          <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>

          {/* Price */}
          <div className="flex items-center gap-4">
            {product.discount ? (
              <>
                <span className="line-through text-gray-400 text-lg">
                  ₹{price.toFixed(2)}
                </span>
                <span className="text-blue-600 font-bold text-2xl">
                  ₹{discountedPrice.toFixed(2)}
                </span>
                <span className="flex items-center gap-1 bg-red-100 text-red-600 px-3 py-1 rounded-md font-semibold text-sm">
                  <LocalOfferIcon fontSize="small" /> {product.discount}% OFF
                </span>
              </>
            ) : (
              <span className="text-blue-600 font-bold text-2xl">
                ₹{price.toFixed(2)}
              </span>
            )}
          </div>

          {/* Quantity & Unit */}
          <div className="text-gray-700 text-sm">
            Quantity: {product.quantity} {product.unit}
          </div>

          {/* Description */}
          <p className="text-gray-700 leading-relaxed">{product.description}</p>

          {/* Vendor Info */}
          <div className="border-t border-gray-200 pt-4 text-gray-600 text-sm flex flex-col gap-1">
            <span>Type: {product.vendor.type}</span>
            <span>Email: {product.vendor.email}</span>
            <span>Mobile: {product.vendor.mobileNumber}</span>
            <span>Organization: {product.vendor.organizationName}</span>
            <span>
              Address: {product.vendor.addressStreet},{" "}
              {product.vendor.addressCity}, {product.vendor.addressState},{" "}
              {product.vendor.addressCountry}, {product.vendor.addressZipcode}
            </span>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-6">
            <button
              onClick={() => onBuyNow?.(product)}
              className="flex-1 bg-green-600 text-white py-3 rounded-lg font-medium text-lg hover:bg-green-700 transition-colors shadow-md"
            >
              Buy Now
            </button>
            <button
              onClick={() => onAddToCart?.(product)}
              className="flex-1 flex items-center justify-center gap-2 bg-blue-600 text-white py-3 rounded-lg font-medium text-lg hover:bg-blue-700 transition-colors shadow-md"
            >
              <ShoppingCartIcon /> Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
