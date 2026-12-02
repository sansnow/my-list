import type { Media } from "@/types/media";
import { CheckCircle2 } from "lucide-react";
import Image from "next/image";

const Card = ({
  title,
  type,
  description,
  status = "in_progress",
  coverUrl,
  releaseYear = 1999,
}: Media, showStatus = true) => {
  return (
    <div className=" bg-card rounded-xl border border-border flex flex-col">
      <div>
        <div className="w-full rounded-xl relative aspect-16/10 overflow-hidden">
          <Image
            alt="cover image"
            fill
            className="object-cover w-full"
            src={coverUrl}
          ></Image>
        </div>

        <div className="p-2 flex flex-col gap-y-2.5">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold capitalize">{title.replace("_", " ")}</h1>
            {showStatus && (<div className="progress_div flex items-center text-sm bg-success/35 capitalize w-fit p-1 px-2 rounded-2xl gap-1">
              <CheckCircle2 className="size-4" />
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

          <button className="bg-primary text-primary-foreground hover:bg-primary-hover active:scale-90 duration-200 text-xl font-semibold py-2 rounded-xl cursor-pointer" >
            Add to Library
          </button>
        </div>
      </div>
    </div>
  );
};

export default Card;
