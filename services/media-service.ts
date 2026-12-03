import { mockMedia } from "@/data/mock-media";
import type { Media, SupabaseMedia } from "@/types/media";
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

    if(!response.ok){
        throw new Error("Failed to fetch library");
    };

    const data: SupabaseMedia[] = await response.json();

    console.log("hello ji")
    console.log("api response", data)

    return data;
}

export async function getMediaById(
    id: string
): Promise<Media | undefined> {
    return mockMedia.find((media) => media.id == id)
}