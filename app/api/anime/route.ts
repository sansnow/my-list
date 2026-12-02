import { NextRequest, NextResponse } from "next/server";
import type {SearchMedia } from "@/types/media";


const query = `
    query ($search: String){
      Page(page: 1, perPage: 8) {
        media(search: $search, type: ANIME, isAdult: false){
          id
          title {
            english
          }
          description(asHtml: false)
          coverImage {
            medium
          }
          seasonYear
        }
      }
    }
  `;

type RawApiData = {
  id: number;
  title: {
    english: string | null;
  };
  description: string;
  coverImage: {
    medium: string;
  };
  seasonYear: null | number;
};

export async function GET(request: NextRequest) {
  const search = request.nextUrl.searchParams.get("query")?.trim();

  if (!search) {
    return NextResponse.json({ error: "Missing Query" }, { status: 400 });
  }

  try {
    const response = await fetch("https://graphql.anilist.co", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        query,
        variables: { search },
      }),
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: "Anime Request Failed" },
        {
          status: response.status,
        },
      );
    }

    const data = await response.json();

    if (data.errors) {
      return NextResponse.json(
        { error: "Anime request Failed" },
        { status: 502 },
      );
    }

    const apiRawDataArray: RawApiData[] = data.data.Page.media;

    const normalisedData: SearchMedia[] = apiRawDataArray.map((item) => ({
      id: item.id.toString(),
      title: item.title.english || "",
      description: item.description,
      coverUrl: item.coverImage.medium,
      releaseYear: item.seasonYear,
      type: "anime",
    }))


    return NextResponse.json(normalisedData);
  } catch (error) {
    return NextResponse.json({ error, status: 500 });
  }
}
