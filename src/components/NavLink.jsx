"use client";

import React from 'react'
import Link from 'next/link'
import { usePathname } from "next/navigation";

function NavLink({ link }) {
  const pathName = usePathname();
  const active = pathName === link.url;
  return (
    <Link
      className={`rounded px-2 py-1 whitespace-nowrap ${active ? "bg-black text-white dark:bg-white dark:text-black" : ""}`}
      href={link.url}
    >
      {link.title}
    </Link>
  )
}

export default NavLink
