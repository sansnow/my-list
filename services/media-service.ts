import { mockMedia } from "@/data/mock-media";
import type { Media } from "@/types/media";


export async function getMedia(): Promise<Media[]>{
    // const response = await fetch(
    //     `${process.env.APP_URL}/library`
    // )

    // console.log("hello ji")
    // console.log(response)

    return mockMedia;    
}

export async function getMediaById(
    id: string
): Promise< Media | undefined> {
    return mockMedia.find((media) => media.id == id)
}