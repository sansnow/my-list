"use client"

import { removeFromLibrary } from "@/services/library-service"
import { SearchMedia } from "@/types/media"
import { useRouter } from "next/navigation";
import { Slide, toast } from "react-toastify";
import { ToastContainer } from "react-toastify/unstyled";

const RemoveFromLibBtn = ({ media }: { media: SearchMedia }) => {

  const router = useRouter();

  const handleRemove = async () => {
    try {
      await removeFromLibrary(media.id);

      toast.success(`removed ${media.title.length < 20 ? media.title : media.title.slice(0, 20) + "..."} from library`, {
        style: {
          backgroundColor: "#222222",
          color: "#e8e3e3",
        }
      })

      router.refresh();
    } catch (error) {
      console.log(error);
    }


  }

  return (
    <>
    <div onClick={handleRemove} className="bg-danger text-primary-foreground hover:bg-secondary-hover hover:text-foreground active:scale-90 duration-200 text-xl font-semibold py-2 rounded-xl cursor-pointer text-center" >
      Remove From Lib

    </div>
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

export default RemoveFromLibBtn
