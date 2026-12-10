import { mockMedia } from "@/data/mock-media";
import type { Media, MediaType, SupabaseMedia } from "@/types/media";
import { cookies } from "next/headers";

export async function getLibraryMedia(): Promise<SupabaseMedia[]> {
    const cookieStore = await cookies();
    const response = await fetch(
        `${process.env.APP_URL}/api/library`,
        {
            headers: {
                Cookie: cookieStore.toString(),
            },
        }
    );

    if (!response.ok) {
        throw new Error("Failed to fetch library");
    };
    const data: SupabaseMedia[] = await response.json();

    return data;
}

export async function MediaLibraryByType(type: MediaType) {
    let errorMessage = "";
    let mediaResults: SupabaseMedia[] = [];

    try {
        const cookieStore = await cookies();

        const params = new URLSearchParams({
            type: type
        });

        const resp = await fetch(`${process.env.APP_URL}/api/library/type?${params}`, {
            headers: {
                Cookie: cookieStore.toString(),
            },
            cache: "no-store",
        });

        if (!resp.ok) {
            throw new Error("can't fetch your library");
        }
        mediaResults = await resp.json();

        console.log("media results :: ", mediaResults);

    } catch (error) {
        console.log(error);
        errorMessage = "Failed to fetch media";
        return { mediaResults, errorMessage };
    }

    return { mediaResults, errorMessage };
}



// export async function getMediaById(
//     id: string
// ): Promise<Media | undefined> {
//     return mockMedia.find((media) => media.id == id)
// }

