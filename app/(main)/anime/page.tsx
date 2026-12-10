import Card from "@/Components/ui/Card";
import { MediaLibraryByType } from "@/services/media-service";
import { SupabaseMedia } from "@/types/media";
import { cookies } from "next/headers";
import { Suspense } from "react";


const AnimeLibrary = async () => {
  const {mediaResults, errorMessage} = await MediaLibraryByType("anime");

  return (<div className="grid grid-cols-3 gap-4">
    {errorMessage && <div> {errorMessage} </div>}
    {
      mediaResults && mediaResults.map((item, idx) => (
        item.title.trim() != "" && <Card
          id={item.id}
          coverUrl={item.cover_url || ""}
          status="in_progress"
          title={item.title}
          type={item.type}
          description={item.description || ""}
          releaseYear={Number(item.release_year)}
          key={idx}
          showStatus={false}
          showAddtoLibBtn={false}
        />
      ))
    }
  </div>)
}

const page = async () => {

  return <div>

    <h1>Your Anime Library</h1>

    <Suspense fallback={<p>Loading....</p>}>
      <AnimeLibrary />
    </Suspense>

  </div>;
};

export default page;
