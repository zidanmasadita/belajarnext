"use client";

import { FileSearchIcon } from "@phosphor-icons/react";
import React from "react";
import Link from "next/link";

const NotFound = () => {
  return (
    <>
      <div className="text-4xl text-dark gap-4 font-bold text-center flex items-center justify-center min-h-screen flex-col">
        <FileSearchIcon className="text-dark" size={48}></FileSearchIcon>
        <div>
          <h1>Halaman tidak ditemukan...</h1>
        </div>
        <Link href="/" className="text-2xl underline text-accent hover:text-dark transition-all">
          Kembali
        </Link>
      </div>
    </>
  );
};

export default NotFound;
