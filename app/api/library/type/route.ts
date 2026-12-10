import { createClient } from "@/lib/supabase/server";
import { MediaType } from "@/types/media";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
    const supabase = await createClient();
    
    const type = request.nextUrl.searchParams.get("type")?.trim() || "";

    if (!isMediaType(type)) {
        return NextResponse.json(
            { error: "invalid media type" },
            { status: 400 }
        );
    }

    const {data: {user}, error: authError} = await supabase.auth.getUser();

    if (authError || !user) {
        return NextResponse.json(
            { error: "Unauthorised" },
            { status: 401 }
        );
    }


    const {data, error} = await supabase
        .from("library_items")
        .select("*")
        .eq("user_id",user.id)
        .eq("type", type)
        .order("created_at", {ascending: false});

    if (error) {
        return NextResponse.json(
            {error: "failed to fetch library"},
            { status: 500 }
        );
    }

    return NextResponse.json(data);
}

function isMediaType(type: unknown): type is MediaType {
    return (
        type === "anime" ||
        type === "movie" ||
        type === "game" ||
        type === "book"
    )
}