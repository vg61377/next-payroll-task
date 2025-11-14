"use client";

import React from "react";
import FormTextField from "../common/FormTextField";
import FormAutocomplete from "../common/FormAutocomplete";

interface Props {
  search: string;
  setSearch: (v: string) => void;
  sort: string;
  setSort: (v: string) => void;
  sortOptions: { label: string; value: string }[];
}

const SearchSortBar: React.FC<Props> = ({
  search,
  setSearch,
  sort,
  setSort,
  sortOptions,
}) => {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
      <FormTextField
        value={search}
        onChange={setSearch}
        label="Search Products"
        placeholder="Search"
      />
      <FormAutocomplete
        name="sort"
        label="Sort Products"
        options={sortOptions}
        value={sort}
        onChange={setSort}
      />
    </div>
  );
};

export default SearchSortBar;
