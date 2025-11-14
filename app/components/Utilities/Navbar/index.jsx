import React from "react";
import Link from "next/link";
import InputSearch from "./InputSearch";

const Navbar = () => {
  return (
    <header className="bg-accent p-4">
      <div className="flex md:flex-row flex-col justify-between md:items-center gap-2 items-center">
        <Link href="/" className="font-bold text-primary hover:text-secondary transition-all text-2xl">
          Nonton Pilem
        </Link>
        <InputSearch />
      </div>
    </header>
  );
};

export default Navbar;
