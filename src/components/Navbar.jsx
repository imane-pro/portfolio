"use client"
import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import NavLink from './NavLink';
import ThemeToggle from './ThemeToggle';
import { motion } from 'framer-motion';
const links = [
  { url: '/', title: "Home" },
  { url: '/projects', title: "Projets" },
  { url: '/skills', title: "Compétences" },
  { url: '/design', title: "Design" },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const topVariants = {
    closed: {
      rotate: 0,
    },
    opened: {
      rotate: 45,
      backgroundColor: "rgb(255,255,255)",
    },
  };
  const centerVariants = {
    closed: {
      opacity: 1,
    },
    opened: {
      opacity: 0,
    },
  };

  const bottomVariants = {
    closed: {
      rotate: 0,
    },
    opened: {
      rotate: -45,
      backgroundColor: "rgb(255,255,255)",
    },
  };

  const listVariants = {
    closed: {
      x: "100vw",
    },
    opened: {
      x: 0,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.2,
      },
    },
  };

  const listItemVariants = {
    closed: {
      x: -10,
      opacity: 0,
    },
    opened: {
      x: 0,
      opacity: 1,
    },
  };


  return (
    <div className='h-full flex items-center justify-between gap-4 px-4 sm:px-8 md:px-12 lg:px-20 xl:px-48 text-base lg:text-lg relative'>
      {/* Desktop links */}
      <div className='hidden md:flex items-center gap-1 lg:gap-3'>
        {links.map(link => (
          <NavLink link={link} key={link.title} />
        ))}
      </div>

      {/* Logo */}
      <Link href='/' className='shrink-0 text-sm bg-black dark:bg-white rounded-md p-1 font-semibold flex items-center justify-center'>
        <span className='text-white dark:text-black mr-1'>Imane</span>
        <span className='w-12 h-8 rounded bg-white dark:bg-black text-black dark:text-white flex items-center justify-center'>Arroub</span>
      </Link>

      {/* Social media links + theme (desktop) */}
      <div className="hidden md:flex items-center gap-3 lg:gap-4">
        <Link href='https://github.com/imane-pro' target="_blank" rel="noopener noreferrer">
          <Image src="/github.png" width={24} height={24} alt="GitHub" className="dark:bg-white dark:rounded-md dark:p-0.5" />
        </Link>
        <Link href='#'>
          <Image src="/instagram.png" width={24} height={24} alt="Instagram" className="dark:bg-white dark:rounded-md dark:p-0.5" />
        </Link>
        <Link href='#'>
          <Image src="/linkedin.png" width={24} height={24} alt="LinkedIn" className="dark:bg-white dark:rounded-md dark:p-0.5" />
        </Link>
        <ThemeToggle />
      </div>

      {/* Theme + menu button for mobile */}
      <div className="md:hidden flex items-center gap-4">
        <ThemeToggle />
        <button
          className="w-10 h-8 flex flex-col justify-between z-50 relative"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Menu"
        >
          <motion.div
            variants={topVariants}
            animate={open ? "opened" : "closed"}
            className="w-10 h-1 bg-black dark:bg-white rounded origin-left"
          ></motion.div>
          <motion.div
            variants={centerVariants}
            animate={open ? "opened" : "closed"}
            className="w-10 h-1 bg-black dark:bg-white rounded"
          ></motion.div>
          <motion.div
            variants={bottomVariants}
            animate={open ? "opened" : "closed"}
            className="w-10 h-1 bg-black dark:bg-white rounded origin-left"
          ></motion.div>
        </button>
        {/* MENU LIST */}
        {open && (
          <motion.div
            variants={listVariants}
            initial="closed"
            animate="opened"
            className="absolute top-0 left-0 w-screen h-screen bg-black text-white flex flex-col items-center justify-center gap-8 text-4xl z-40"
          >
            {links.map((link) => (
              <motion.div variants={listItemVariants} key={link.title}>
                <Link href={link.url} onClick={() => setOpen(false)}>{link.title}</Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}

export default Navbar;
