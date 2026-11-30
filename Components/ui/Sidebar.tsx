"use client"

import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {


    const pathname = usePathname();

    const [isOpen, setIsOpen] = useState(true);

    const sidebarLinks = ["anime", "books", "movies", "games"]

    return (
        <div className={`cursor-pointer transition-all duration-300 bg-sidebar border border-border m-3 rounded-sm p-2 px-4 ${isOpen ? 'w-1/4' : 'w-16 flex items-start justify-center'}`}>
            <div onClick={() => setIsOpen(!isOpen)} className="mt-4 flex items-center text-xl justify-between transition-all duration-400">
                {isOpen && <h1>My List</h1>}
                <div className="cursor-pointer w-5 h-5">
                    {isOpen ? <PanelLeftClose onClick={() => setIsOpen(!isOpen)} className="w-full h-full" /> : <PanelLeftOpen onClick={() => setIsOpen(!isOpen)} className="w-full h-full" />}
                </div>
            </div>

            {isOpen ? <ul className="w-full my-4 flex flex-col items-center justify-center gap-2 ">

                {sidebarLinks.map((name, idx) => (<Link href={`${name}`} key={idx} className={`w-full p-2 rounded cursor-pointer ${name == pathname.slice(1) ? "bg-secondary" : ""} capitalize hover: hover:text-primary-hover`}>
                    {name}
                </Link>))}
                    {}

                {/* <Link href={"/books"} className={`w-full p-2 rounded cursor-pointer hover:bg-primary-foreground hover:text-primary-hover`}>Books</Link>
                <Link href={"/movies"} className={`w-full p-2 rounded cursor-pointer hover:bg-primary-foreground hover:text-primary-hover`}>Movies</Link>
                <Link href={"/games"} className={`w-full p-2 rounded cursor-pointer hover:bg-primary-foreground hover:text-primary-hover`}>Games</Link> */}


            </ul> : <></>}



        </div>
    )
}