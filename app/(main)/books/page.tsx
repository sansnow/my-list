import Card from "@/Components/ui/Card";
import { MediaLibraryByType } from "@/services/media-service";
import { Suspense } from "react";

export default function Books() {

    const BookLibrary = async () => {
        const { mediaResults, errorMessage } = await MediaLibraryByType("book");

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

    return (
        <div>
            hello books bye uni

            <Suspense fallback={<p>loading ...</p>}>
                <BookLibrary />
            </Suspense>
        </div>
    )
}