import type { Media, SearchMedia } from "@/types/media";
import Image from "next/image";
import AddToLibrary from "./AddToLibrary";
import CardStatus from "./CardStatus";
import RemoveFromLibBtn from "./RemoveFromLibBtn";

type CardProps = Media & {
  showStatus?: boolean;
  showAddtoLibBtn?: boolean
}

const Card = ({
  title,
  type,
  description,
  status,
  coverUrl,
  releaseYear = 1999,
  id,
  showStatus = true,
  showAddtoLibBtn = true
}: CardProps) => {

  const media: SearchMedia = {
    id,
    coverUrl,
    description,
    releaseYear,
    title,
    type,
  }

  return (
    <div className=" bg-card rounded-xl border border-border flex flex-col h-full">
      <div className="flex flex-col flex-1">
        <div className="w-full flex-1 h-full  rounded-xl relative aspect-16/10 overflow-hidden">
          {
            coverUrl?.trim() != "" ?
              (<Image
                alt="cover image"
                fill={true}
                sizes="22vw"
                quality={100}
                className="object-cover w-full "
                src={coverUrl}
              ></Image>)
              : "Image not found"
          }
        </div>

        <div className="p-2 flex flex-col gap-y-2.5 flex-1">
          <div className="flex justify-between w-full ">
            <h1 className="text-2xl font-bold capitalize">{title.replace("_", " ")}</h1>
            {showStatus && (<CardStatus id={id} status={status} />)}
          </div>

          <div className="text-lg opacity-80 flex items-center gap-1">
            <h3 className="capitalize">{type}</h3>
            <div className="dot w-1 h-1 mt-1 bg-white rounded-full opacity-70"></div>
            <h3 className="">{releaseYear ? releaseYear : ""}</h3>
          </div>

          <p className="text-sm opacity-80">
            {description && description.split(" ")?.length > 20 ? description.split(" ").slice(0, 20).join(" ") + "....." : description}
          </p>

          <div className="mt-auto ">
            {showAddtoLibBtn ? <AddToLibrary media={media} /> : <RemoveFromLibBtn media={media} />}

          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
