"use client";

import { MagnifyingGlassIcon } from "@phosphor-icons/react";
import { useRef } from "react";
import { useRouter } from "next/navigation";

const InputSearch = () => {
  const searchRef = useRef();
  const router = useRouter();

  const handleSearch = (event) => {
    const keyword = searchRef.current.value;

    if (!keyword) return;

    if (event.key === "Enter" || event.type === "click") {
      event.preventDefault();
      router.push(`/search/${keyword}`);
    }
  };

  return (
    <div className="relative">
      <input placeholder="cari anime..." className="bg-white border p-2 rounded-full border-primary focus:outline-none" ref={searchRef} onKeyDown={handleSearch} />
      <button className="absolute top-1.5 end-3" onClick={handleSearch}>
        <MagnifyingGlassIcon size={28} className="cursor-pointer text-dark" />
      </button>
    </div>
  );
};

export default InputSearch;
