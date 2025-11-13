"use client";

import ProductList from "@/app/components/Product/ProductList";
import SearchSortBar from "@/app/components/SearchSort/SearchSortBar";
import { useDebounce } from "@/hooks/useDebounce";
import { productService } from "@/services/productService";
import { useEffect, useState } from "react";

const sortOptions = [
  { label: "Price: Low → High", value: "asc" },
  { label: "Price: High → Low", value: "desc" },
  { label: "Name: A → Z", value: "nameAsc" },
  { label: "Name: Z → A", value: "nameDesc" },
];

function page() {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState(sortOptions[0]);
  const [products, setProducts] = useState([]);
  const debounceValue = useDebounce(search);

  const fetchProducts = async () => {
    const params = { page: 1, limit: 10, search: debounceValue };
    const res = await productService.fetchAllProduct(params);
    if (res?.success) {
      setProducts(res?.data?.rows);
    }
    console.log("res", res);
  };

  useEffect(() => {
    fetchProducts();
  }, [debounceValue]);

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-semibold mb-6 text-gray-800">
        Shop Products 🛍️
      </h1>
      <SearchSortBar
        search={search}
        setSearch={setSearch}
        sort={sort}
        setSort={setSort}
        sortOptions={sortOptions}
      />
      <ProductList products={products} />
    </div>
  );
}

export default page;
