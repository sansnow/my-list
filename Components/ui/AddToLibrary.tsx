"use client"

import { addMediaToLibrary } from '@/services/library-service';
import { SearchMedia } from '@/types/media'

const AddToLibrary = ({ media }: { media: SearchMedia }) => {

    const addToLibrary = async () => {
        try {
            await addMediaToLibrary(media);
        } catch (error) {
            console.error(error)
        }
    }

    return (
        <button onClick={addToLibrary} className="bg-primary text-primary-foreground hover:bg-primary-hover active:scale-90 duration-200 text-xl font-semibold py-2 rounded-xl cursor-pointer" >
            Add to Library
        </button>
    )
}

export default AddToLibrary
