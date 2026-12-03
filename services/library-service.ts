import type { SearchMedia, SupabaseMedia } from "@/types/media";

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