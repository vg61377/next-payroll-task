"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useDispatch } from "react-redux";
import { addToCart } from "@/store/slices/cartSlice";
import ProductDetails from "@/app/components/Product/ProductDetails";
import { productService } from "@/services/productService";

const ProductPage = () => {
  const params = useParams();
  const productId = params.id;
  const [product, setProduct] = useState<any>(null);
  const dispatch = useDispatch();

  const getProduct = async () => {
    const res = await productService.fetchSingleProduct(productId);
    setProduct(res.data);
  };

  useEffect(() => {
    getProduct();
  }, [productId]);

  const handleAddToCart = (product: any) => {
    dispatch(addToCart(product));
  };

  const handleBuyNow = (product: any) => {
    console.log("Buy now clicked", product);
  };

  if (!product) return <div>Loading...</div>;

  return (
    <div>
      <ProductDetails
        product={product}
        onAddToCart={handleAddToCart}
        onBuyNow={handleBuyNow}
      />
    </div>
  );
};

export default ProductPage;
