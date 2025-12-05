"use client";

// import { Dashboard } from "@/components/Dashboard";
import BabyVideos from "@/components/BabyVideos";
import { Sidebar } from "@/components/Sidebar";
import React from "react";
import {
  IconArrowLeft,
  IconSettings,
  IconUserBolt,
  IconHome,
} from "@tabler/icons-react";

const links = [
  { label: "Home", href: "/", icon: <IconHome className="h-5 w-5" /> },
  { label: "Profile", href: "/profile", icon: <IconUserBolt className="h-5 w-5" /> },
  { label: "Settings", href: "#", icon: <IconSettings className="h-5 w-5" /> },
  { label: "Logout", href: "#", icon: <IconArrowLeft className="h-5 w-5" /> },
];

export default function Home() {

  const [open, setOpen] = React.useState(false);

  return (
    <>
      <Sidebar link={links} open={open} setOpen={setOpen}>
         <BabyVideos />
      </Sidebar>
    </>
  );
}
