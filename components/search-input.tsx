"use client";

import { useEffect, useState } from "react";
import { SearchIcon } from "lucide-react";
interface SearchInputProps {
  onSearch: (e: string) => void;
}

export default function SearchInput({ onSearch }: SearchInputProps) {
  const [search, setSearch] = useState("");

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      onSearch(search);
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [search, onSearch]);

  return (
    <div className="relative max-w-md mx-auto">
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <SearchIcon className="h-5 w-5 text-gray-400" />
      </div>
      <input
        type="text"
        placeholder="Search Pokemon..."
        className="block w-full pl-10 pr-3 py-2 rounded-md bg-white leading-5 placeholder-gray-500 focus:outline-none focus:ring-1 focus:placeholder-gray-400 focus:ring-red-500 focus:border-red-500 sm:text-sm"
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
}
