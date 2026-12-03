"use client"

import { usePathname, useRouter } from "next/navigation";

const ClearResults = () => {
    const router = useRouter();
    const pathname = usePathname();

    const clearResults = () => {
        router.push(pathname);
    };

    return (
        <button onClick={clearResults} className="underline text-danger cursor-pointer">clear results</button>
    )
}

export default ClearResults
