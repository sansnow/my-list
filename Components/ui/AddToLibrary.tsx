"use client"

import { addMediaToLibrary } from '@/services/library-service';
import { SearchMedia } from '@/types/media'
import { Slide, ToastContainer, toast } from 'react-toastify';


const AddToLibrary = ({ media }: { media: SearchMedia }) => {

    const addToLibrary = async () => {
        try {
            await addMediaToLibrary(media);

            toast(`added ${media.title.length < 20 ? media.title : media.title.slice(0, 20) + "..."} to library`, {
                style: {
                    backgroundColor: "#222222",
                    color: "#e8e3e3",
                }
            })
        } catch (error) {
            console.error(error)
        }
    }

    return (
        <>
            <button onClick={addToLibrary} className="bg-primary text-primary-foreground w-full hover:bg-primary-hover active:scale-90 duration-200 text-xl font-semibold py-2 rounded-xl cursor-pointer" >
                Add to Library
            </button>
            <ToastContainer
                toastClassName={"text-sm"}
                position='top-right'
                hideProgressBar
                autoClose={1700}
                newestOnTop
                closeOnClick
                pauseOnFocusLoss
                draggable
                pauseOnHover 
                theme='dark'
                transition={Slide}
            />
        </>
    )
}

export default AddToLibrary
