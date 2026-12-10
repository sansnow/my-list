import { getLibraryMedia } from "@/services/media-service";
import Card from "@/Components/ui/Card";
import { MediaType, SearchMedia, SupabaseMedia } from "@/types/media";
import { cookies } from "next/headers";
import ClearResults from "@/Components/ui/ClearResults";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ query?: string, type?: MediaType }>;
}) {
  const { query, type } = await searchParams;

  let searchResults: SearchMedia[] = [];
  let errorMessage = "";

  const endpoints: Record<MediaType, string> = {
    movie: "/api/movies",
    anime: "/api/anime",
    book: "/api/books",
    game: "/api/games",
  };

  const endpoint = type ? endpoints[type] : undefined;
  const isSearching = Boolean(query?.trim() && endpoint);

  if (query?.trim() && endpoint) {
    try {
      const cookieStore = await cookies();
      const params = new URLSearchParams({
        query: query.trim(),
      });

      // console.log("query :: ", query);
      // console.log("isSearching :: ", isSearching);
      // console.log("endpoint :: ", endpoint);
      // console.log("type :: ", type);


      const response = await fetch(
        `${process.env.APP_URL}${endpoint}?${params}`,
        {
          headers: {
            Cookie: cookieStore.toString(),
          },
          cache: "no-store",
        }
      );

      if (!response.ok) {
        throw new Error("Failed to fetch");
      }

      searchResults = await response.json();
    } catch (error) {
      console.error(error);
      errorMessage = "Failed to fetch results";
    }
  }

  const media: SupabaseMedia[] = await getLibraryMedia();

  // console.log(media);

  return (
    <div className="text-3xl overflow-hidden">
      <h1 className="my-2">
        {isSearching ?
          (
            <span className="text-lg">
              Search results for : <span className="font-bold text-accent">{query}</span>
              {"   "}

              <ClearResults />
            </span>
          )
          : "your content"}
      </h1>

      {errorMessage && <p>{errorMessage}</p>}

      <div className="grid grid-cols-3 gap-4 ">
        {
          isSearching
            ? searchResults.map((item, idx) => (
              item.title.trim() != "" && <Card
                id={item.id}
                coverUrl={item.coverUrl || ""}
                status="in_progress"
                title={item.title}
                type={item.type}
                description={item.description || ""}
                releaseYear={Number(item.releaseYear)}
                key={idx}
                showStatus={false}
              />)
            )
            : (
              media.map((item, idx) => (
                <Card
                  showAddtoLibBtn={false}
                  coverUrl={item.cover_url}
                  description={item.description}
                  key={idx}
                  releaseYear={Number(item.release_year)}
                  showStatus={true}
                  id={item.id}
                  status="in_progress"
                  title={item.title}
                  type={item.type}
                />
              ))

            )
        }
      </div>
    </div>
  );
}
