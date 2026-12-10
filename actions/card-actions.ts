"use server"

import { createClient } from "@/lib/supabase/server";
import { StatusType } from "@/types/media";
import { revalidatePath } from "next/cache";

export async function udpateStatus(id: string, status: StatusType) {
    const supabase = await createClient();

    const {
        data: { user },
        error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
        return { success: false, error: "Unauthorized" }
    }

    const { data, error } = await supabase
        .from("library_items")
        .update({ status })
        .eq("id", id)
        .eq("user_id", user.id)
        .select("id, status")
        .single();

    if (error) {
        return { success: false, error: error.message };
    }

    revalidatePath("/");

    return { success: true, data };
}