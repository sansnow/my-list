"use client"

import { Book, CatIcon, Gamepad, Gamepad2, Gamepad2Icon, LayoutGrid, PanelLeftClose, PanelLeftOpen, Tv } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar({ email }: { email: string | undefined }) {
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(true);
    const sidebarLinks = ["dashboard", "anime", "books", "movies", "games"]
    const sidebarIcons = [<LayoutGrid />, <CatIcon />, <Book />, <Tv />, <Gamepad2Icon />]

    return (
        <div className={`flex flex-col h-[97vh] transition-all duration-300 bg-sidebar border border-border m-3 rounded-sm p-2 px-4 ${isOpen ? 'w-1/5' : 'w-16 flex items-start '}`}>
            <div onClick={() => setIsOpen(!isOpen)} className="mt-4 flex items-center text-xl justify-between transition-all duration-400">
                {isOpen && <h1>My List</h1>}
                <div className={isOpen ? "cursor-pointer w-5 h-5" : "cursor-pointer"}>
                    {isOpen ? <PanelLeftClose onClick={() => setIsOpen(!isOpen)} className="w-full h-full" /> : <PanelLeftOpen onClick={() => setIsOpen(!isOpen)} className="w-full h-full " />}
                </div>
            </div>

            {isOpen ? <ul className="w-full my-4 flex flex-col items-center justify-center gap-2 ">
                {sidebarLinks.map((name, idx) => (<Link href={`${name}`} key={idx} className={`w-full p-2 rounded cursor-pointer ${name == pathname.slice(1) ? "bg-primary-foreground" : ""} capitalize hover: hover:text-primary-hover hover:bg-secondary flex items-center gap-2 justify-between`}>
                    {name} {sidebarIcons[idx]}
                </Link>))}
            </ul> : <></>}

            {isOpen ? <h3 className="mt-auto text-muted text-xl">
                {email}
            </h3> : <></>}
        </div>
    )
}