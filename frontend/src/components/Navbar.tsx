'use client';

import React, { useState } from "react";
import { HoveredLink, Menu, MenuItem, ProductItem } from "./ui/navbar-menu";
import { cn } from "@/lib/utils";
import Link from "next/link";
import "@/components/index.css"
import Image from "next/image";

function Navbar({ className }: { className?: string }) {
  const [active, setActive] = useState<string | null>(null);
  return (
    <div className="nav"
    // className={cn("fixed top-10 inset-x-0 max-w-2xl mx-auto z-50", className)}
    >
      {/* <Menu setActive={setActive}>
        
        <MenuItem setActive={setActive} active={active} item="Home">
        </MenuItem>

        <MenuItem setActive={setActive} active={active} item="Services">
        </MenuItem>

        <MenuItem setActive={setActive} active={active} item="Pricing">
          <div className="flex flex-col space-y-4 text-sm">
            <HoveredLink href="/hobby">Hobby</HoveredLink>
            <HoveredLink href="/individual">Individual</HoveredLink>
            <HoveredLink href="/team">Team</HoveredLink>
            <HoveredLink href="/enterprise">Enterprise</HoveredLink>
          </div>
        </MenuItem>

      </Menu> */}

      <div className="logo">
        <Link href="/profile">
          <img className="" src="/images/logo.jpg" alt="" />
        </Link>
      </div>

      <div className="hs">
        <div className="home">
          <Link href="/">
            <img className="invert" src="/images/home.svg" alt="" />
          </Link>
        </div>
        <div className="search">
          <img className="invert" src="/images/search.svg" alt="" />
          <div className="s-bar">
            <input type="text" placeholder="What do you want to play?" />
          </div>
        </div>
      </div>

      <div className="third">
        {/* <!-- <ul class="bt-1">
                <li>Premium</li>
                <li>Support</li>
                <li>Download</li>
            </ul> --> */}
        <ul className="bt-2">
          <li>Install App</li>
          <li>Sign Up</li>
          <li><button className="btn-ln">Log In</button></li>
        </ul>
      </div>
    </div>
  )
}

export default Navbar
