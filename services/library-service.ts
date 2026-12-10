import type { SearchMedia } from "@/types/media";

export async function addMediaToLibrary(media:SearchMedia) {
    const response = await fetch("/api/library", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(media),
    });

    
    if (!response.ok) {
        throw new Error("Failed to add media");
    }
    
    const data = await response.json();

    return data;
}


export async function removeFromLibrary(id: string) {
    const params = new URLSearchParams({ id });

    console.log(process.env.APP_URL);
    
    const response = await fetch(`/api/library?${params}`, {
        method: "DELETE",
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error)
    }

    return data;
}