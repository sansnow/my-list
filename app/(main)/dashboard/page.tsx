import { getMedia } from "@/services/media-service";
import Card from "@/Components/ui/Card";
import { MediaType } from "@/types/media";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ query?: string , type?: MediaType }>;
}) {
  const media = await getMedia();

  const { query, type } = await searchParams;

  if (query?.trim()) {
    console.log("from dashboard ::", query);
    console.log("type from dashboard ::", type);
  }

  return (
    <div className="text-3xl overflow-hidden">
      <h1 className="my-2">dashboard</h1>

      <div className="grid grid-cols-3 gap-2 ">
        {media.map((mediaa, idx) => (
          <Card
            key={idx}
            title={mediaa.title}
            description={mediaa.description}
            type={mediaa.type}
            releaseYear={mediaa.releaseYear}
            status={mediaa.status}
            coverUrl={mediaa.coverUrl}
            id={mediaa.id}
          ></Card>
        ))}
      </div>
    </div>
  );
}
