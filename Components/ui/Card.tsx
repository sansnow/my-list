import type { Media, SearchMedia } from "@/types/media";
import { Bookmark, CheckCircle2, CirclePause, CirclePlay, CircleX } from "lucide-react";
import Image from "next/image";
import AddToLibrary from "./AddToLibrary";

type CardProps = Media & {
  showStatus?: boolean;
  showAddtoLibBtn?: boolean
}

const Card = ({
  title,
  type,
  description,
  status = "in_progress",
  coverUrl,
  releaseYear = 1999,
  id,
  showStatus = true,
  showAddtoLibBtn = true
}: CardProps) => {
  const statusIcons = {
    planned: Bookmark,
    in_progress: CirclePlay,
    completed: CheckCircle2,
    on_hold: CirclePause,
    dropped: CircleX,
  };

   const statusColors = {
    planned: "text-info",
    in_progress: "text-warning",
    completed: "text-success",
    on_hold: "text-accent",
    dropped: "text-danger",
  };

  const StatusIcon = statusIcons[status];
  const StatusColor = statusColors[status];


  const media: SearchMedia = {
    id,
    coverUrl,
    description,
    releaseYear,
    title,
    type,
  }



  return (
    <div className=" bg-card rounded-xl border border-border flex flex-col">
      <div>
        <div className="w-full rounded-xl relative aspect-16/10 overflow-hidden">
          {
            coverUrl?.trim() != "" ?
            (  <Image
                alt="cover image"
                fill={true}
                sizes="22vw"
                quality={100}
                className="object-cover w-full"
                src={coverUrl}
              ></Image>)
              : "Image not found"
          }
        </div>

        <div className="p-2 flex flex-col gap-y-2.5">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold capitalize">{title.replace("_", " ")}</h1>
            {showStatus && (<div className={`progress_div flex items-center text-sm bg-success/35 capitalize w-fit p-1 px-2 rounded-2xl gap-1` + " " + StatusColor}>
              <StatusIcon className="size-4" />
              {status}
            </div>)}
          </div>

          <div className="text-lg opacity-80 flex items-center gap-1">
            <h3 className="capitalize">{type}</h3>
            <div className="dot w-1 h-1 mt-1 bg-white rounded-full opacity-70"></div>
            <h3 className="">{releaseYear}</h3>
          </div>

          <p className="text-sm opacity-80">
            {description && description.split(" ")?.length > 20 ? description.split(" ").slice(0,20).join(" ") + "....." : description}
          </p>

          {/* <button className="bg-primary text-primary-foreground hover:bg-primary-hover active:scale-90 duration-200 text-xl font-semibold py-2 rounded-xl cursor-pointer" >
            Add to Library
          </button> */}

          {showAddtoLibBtn && <AddToLibrary media={media}/>}
        </div>
      </div>
    </div>
  );
};

export default Card;
