import { NextRequest, NextResponse } from "next/server";
import type { MoviesSearchMedia, SearchMedia } from "@/types/media";


type RawMovieData = {
    Title: string;
    Year: string;
    imdbID: string;
    Poster: string;
}

type OMDbResponse = {
    Search?: RawMovieData[];
    Response: "True" | "False";
    Error?: string;
}

export async function GET(request: NextRequest) {
    const search = request.nextUrl.searchParams.get("query")?.trim();

    if (!search) {
        return NextResponse.json({ error: "Missing Query" }, { status: 400 });
    }

    const apiKey = process.env.OMDB_API_KEY;

    if (!apiKey) {
        return NextResponse.json(
            { error: "Missing Api Key" },
            { status: 500 }
        );
    }

    try {
        const params = new URLSearchParams({
            apikey: apiKey,
            s: search,
            plot: "short",
            type: "movie",
        })

        const response = await fetch(`http://www.omdbapi.com/?${params}`);

        if (!response.ok) {
            return NextResponse.json({ error: "failed to get movie data from the api" }, { status: response.status });
        }

        const data: OMDbResponse = await response.json()

        if (data.Response === "False") {
            if (data.Error === "Movie not found!") {
                return NextResponse.json([]);
            }


            return NextResponse.json(
                { error: data.Error ?? "Search failed" },
                { status: 502 },
            );
        }

        const movies: SearchMedia[] = (data.Search ?? []).map((movie) => ({
            id: movie.imdbID,
            title: movie.Title,
            type: "movie",
            coverUrl: movie.Poster === "N/A"
                ? null 
                : movie.Poster,
            releaseYear: Number(movie?.Year),
        }));


        return NextResponse.json(movies );
    } catch (error) {
        return NextResponse.json(error, { status: 500 })
    }
}