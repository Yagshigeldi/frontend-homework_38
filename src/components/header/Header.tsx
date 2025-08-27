"use client"
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { memo } from 'react';

const Header = () => {
  const path = usePathname()

  const activeClassName = (pathname:string) => {
    return path === pathname ?   "underline text-blue-500": ""
  }

  return (
    <div className="flex gap-4 p-10">
      <h2>Header</h2>
      <Link className={`uppercase ${activeClassName("/")}`}   href={"/"}>Home</Link>
      <Link className={`uppercase ${activeClassName("/about")}`}   href={"/about"}>About</Link>
      <Link className={`uppercase ${activeClassName("/contact")}`}   href={"/contact"}>Contact</Link>
      <Link className={`uppercase ${activeClassName("/about/news")}`}   href={"/about/news"}>News</Link>
    </div>
  );
};

export default memo(Header);