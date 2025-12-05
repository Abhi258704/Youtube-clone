"use client";


import videosdata from "../data/videos.json" assert { type: "json" };
import Image from "next/image";
import { useEffect, useState } from "react";



interface Video {
    id: number,
    title: string,
    description: string,
    url: string,
    thumbnail: string,
    duration: string,
    views: number,
    likes: number,
    channel: string,
    uploadedAt: string,
}

function formatViews(views: number): string {


    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true); // now client-side, safe to render dynamic values
    }, []);




    if (views >= 1_000_000_000) {
        return (views / 1_000_000_000).toFixed(1).replace(/\.0$/, '') + 'B';
    }
    if (views >= 1_000_000) {
        return (views / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'M';
    }
    if (views >= 1_000) {
        return (views / 1_000).toFixed(1).replace(/\.0$/, '') + 'K';
    }
    return views.toString();
}


function BabyVideos() {


    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 overflow-y-auto max-h-[calc(100vh-100px)] scrollbar scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent p-2">
            {videosdata.videos.map((e) => (
                <div key={e.id} className="w-full">
                    {/* Card */}
                    <div className="cursor-pointer w-full">

                        {/* Thumbnail Section */}
                        <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-gray-200">
                            <Image
                                src={"/images/1.jpeg"}
                                alt={e.title || "Video thumbnail"}
                                fill
                                className="object-cover transition-transform duration-300 hover:scale-105"
                            />
                        </div>

                        {/* Video Info Section */}
                        <div className="mt-2 flex gap-3">
                            {/* Channel avatar */}
                            <div className="h-10 w-10 rounded-full overflow-hidden shrink-0">
                                <Image
                                    src={"/images/cover1.jpeg"}
                                    alt={e.channel.name || "Channel avatar"}
                                    width={40}
                                    height={40}
                                    className="object-cover"
                                />
                            </div>

                            {/* Text info */}
                            <div className="flex flex-col overflow-hidden">
                                <h3 className="text-sm font-semibold line-clamp-2">
                                    {e.title}
                                </h3>
                                <p className="text-xs text-gray-400 truncate">{e.channel.name}</p>
                                <p className="text-xs text-gray-400 truncate">
                                    {formatViews(e.views) + " views"} • {e.uploadedAt || "1 min ago"}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default BabyVideos
