import React from "react";
import Link from "next/link";

const Header = ({ title, linkHref, linkTitle }) => {
  return (
    <div className="p-4 gap-2 flex justify-between">
      <h1 className="font-bold text-dark text-2xl">{title}</h1>
      {linkHref && linkTitle ? (
        <Link href={linkHref} className="text-xl text-dark underline hover:text-accent transition-all">
          {linkTitle}
        </Link>
      ) : null}
    </div>
  );
};

export default Header;
