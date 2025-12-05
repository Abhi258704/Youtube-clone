"use client";

import React from "react";
import { Sidebar } from "@/components/Sidebar";
import { IconHome, IconUserBolt, IconSettings, IconArrowLeft } from "@tabler/icons-react";

const links = [
  { label: "Home", href: "/", icon: <IconHome className="h-5 w-5" /> },
  { label: "Profile", href: "/profile", icon: <IconUserBolt className="h-5 w-5" /> },
  { label: "Settings", href: "/settings", icon: <IconSettings className="h-5 w-5" /> },
  { label: "Logout", href: "#", icon: <IconArrowLeft className="h-5 w-5" /> },
];

export default function ProfilePage() {
  const [open, setOpen] = React.useState(false);

  return (
    <Sidebar link={links} open={open} setOpen={setOpen}>
      <div className="p-10">
        <h1 className="text-3xl font-bold mb-4">Profile</h1>
        <p>This is your profile page content.</p>
      </div>
    </Sidebar>
  );
}
