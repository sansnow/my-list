import { createClient } from "@/lib/supabase/server";

export async function getUserEmail() {
    const supabase = await createClient();

    const { data: { user }, error: authError} = await supabase.auth.getUser();

    if (authError) {
        throw new Error("Unauthorised");
    }

    console.log(user?.email);

    return user?.email;
}