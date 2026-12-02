"use client"
import { Book, CatIcon, Gamepad2Icon, HomeIcon, Search, Tv } from "lucide-react";
import Link from "next/link";
import LogoutButton from "./LogoutButton";
import { usePathname, useRouter } from "next/navigation";
import React, { SubmitEventHandler, useState } from "react";
import type { Media, MediaType } from "@/types/media";


export default function Navbar() {
  const pathname = usePathname();

  const [query, setQuery] = useState("");
  const router = useRouter();

  const [selectedMedia, setSetselectedMedia] = useState<MediaType>("anime");

  const medias = ["anime", "book", "movie", "game",];

  const handleSearch: React.SubmitEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();

    if (!query.trim()) return;

    router.push(`/dashboard?query=${encodeURIComponent(query.trim())}&type=${selectedMedia}`);
  };

  const mediaTypeIcons = [<CatIcon />, <Book />, <Tv />, <Gamepad2Icon />]



  return (
    <div className="w-full text-xl p-2 px-3 flex items-center justify-between gap-4 border border-border bg-sidebar rounded mt-3">
      <div className="flex items-center gap-2">
        <Link className="cursor-pointer" href={"/dashboard"}>
          <HomeIcon />
        </Link>
        <h1 className="capitalize">{pathname.slice(1)}</h1>
      </div>

      <form onSubmit={handleSearch} className="searchbar flex-1 border border-border mx-5 flex items-center gap-2 rounded p-2 px-4">
        <div className="cursor-pointer ">

          <select className="capitalize bg-secondary p-1 rounded px-2 active:scale-90 cursor-pointer" value={selectedMedia} onChange={(e) => setSetselectedMedia(e.target.value as MediaType)}>
            {medias.map((media, idx) => (
              <option value={media} key={idx}>{media}</option>
            ))}
          </select>

          {/* <h2 className="capitalize bg-secondary p-1 rounded px-2 active:scale-90">
            {selectedMedia}
          </h2>

          <ul className="dropdown-elem capitalize">
              {remainingMedias.map((media, idx) => (
                <li key={idx}>{media}</li>
              ))}
          </ul> */}
        </div>
        <input onChange={(e) => setQuery(e.target.value)} value={query} placeholder="just type here" type="search" className="appearance-none mx-5 flex-1 focus:border-0 focus:outline-0 focus:ring-0 caret-mauve-200" />
        <button type="submit" className="bg-primary rounded-md p-1.5 cursor-pointer">
          <Search size={20} />
        </button>
      </form>

      <LogoutButton />
    </div>
  );
}
