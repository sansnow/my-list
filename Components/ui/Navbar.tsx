import { HomeIcon, Search } from "lucide-react";
import Link from "next/link";
import LogoutButton from "./LogoutButton";

export default function Navbar() {
  return (
    <div className="w-full text-xl p-2 flex items-center justify-between border border-border bg-sidebar rounded mt-3">
      <Link className="cursor-pointer" href={"/dashboard"}>
        <HomeIcon />
      </Link>

      <div className="searchbar  border border-border flex items-center justify-between rounded p-2 px-4">
        <input placeholder="just type here" type="search" className="outline-0 caret-mauve-200 " />

        <Search className="cursor-pointer"/>
      </div>

      <LogoutButton/>
    </div>
  );
}
