import { createClient } from "@/lib/supabase/server";
import { NextResponse, NextRequest } from "next/server";
import z from "zod";

const mediaSchema = z.object({
    id: z.string().trim().min(1),
    type: z.enum(["anime", "movie", "game", "book"]),
    title: z.string().trim().min(1).max(500),
    description: z.string().nullable().optional(),
    coverUrl: z.string().nullable().optional(),
    releaseYear: z.number().int().nullable().optional(),
});

export async function POST(request: NextRequest) {
    const supabase = await createClient();

    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
        return NextResponse.json(
            { error: "Unauthorized Access" },
            { status: 401 }
        );
    }

    const body = await request.json().catch(() => null);
    const result = mediaSchema.safeParse(body);

    if (!result.success) {
        return NextResponse.json(
            { error: "Invalid media data" },
            { status: 400 }
        );
    } 

    const media = result.data;

    const { data, error } = await supabase
        .from("library_items")
        .insert({
            user_id: user.id,
            external_id: media.id,
            type: media.type,
            title: media.title,
            description: media.description ?? null,
            cover_url: media.coverUrl ?? null,
            release_year: media.releaseYear ?? null,
            status: "planned",
        })
        .select()
        .single();

    if (error) {
        if (error.code == "23505") {
            return NextResponse.json(
                {error: "Already in your list"},
                { status: 409 }
            );
        }

        console.error(error);

        return NextResponse.json(
            { error: "Failed to add this media" },
            { status: 500 }
        );
    }

    return NextResponse.json(data, { status: 201 });
};

export async function GET() {
    const supabase = await createClient();

    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
        return NextResponse.json(
            { error: "unauthorized" },
            { status: 401 },
        );
    }

    const { data, error } = await supabase
        .from("library_items")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false});

    
    if (error) {
        return NextResponse.json(
            { error: "Failed to fetch library" },
            { status: 500 }
        );
    }

    return NextResponse.json(data);
}

export async function DELETE(request: NextRequest) {
    const supabase = await createClient();

    const {data: {user}, error: authError} = await supabase.auth.getUser();

    if (authError || !user) {
        return NextResponse.json(
            { error: "Unauthorised Access" },
            { status: 401 }
        );
    }

    const id = request.nextUrl.searchParams.get("id")?.trim();

    if (!id) {
        return NextResponse.json(
            { error: "An id is required" },
            { status: 400 }
        );
    }

    const {data, error} = await supabase
        .from("library_items")
        .delete() 
        .eq("id", id)
        .eq("user_id", user.id)
        .select("external_id")
        .maybeSingle();

    if (error) {
        return NextResponse.json(
            { error: "Failed to remove this media" },
            { status: 500 }
        );
    }

    if (!data) {
        return NextResponse.json(
            { error: "Media not found" },
            { status: 404 },
        );
    }

    return NextResponse.json(
        { message: "Media removed successfully"},
        { status: 200 }
    )
};