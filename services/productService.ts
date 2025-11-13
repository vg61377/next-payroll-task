import apiClient from "./apiClient";

const ENDPOINTS = {
    ALLPRODUCTS: "product",
    GETPRODUCTBYID: (id: string) => `product/${id}`
}

const fetchAllProduct = async(params) => {
    const res = await apiClient.get(ENDPOINTS.ALLPRODUCTS, {params});
    return res;
}

const fetchSingleProduct = async(id) => {
    const res = await apiClient.get(ENDPOINTS.GETPRODUCTBYID(id));
    return res;
}

export const productService = {
    fetchAllProduct,
    fetchSingleProduct
}