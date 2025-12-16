import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const supabase = await createClient();

  const { email, password } = await req.json();

  const {
    data: { user },
    error,
  } = await supabase.auth.signUp({
    email,
    password,
  });

  if (error) {
    throw error;
    // return NextResponse.json({ success: false });
  }

  const userId = user?.id;

  if (!userId) throw new Error("User ID not created");

  const { error: profileError } = await supabase.from("profiles").insert({
    id: userId,
  });
  if (profileError) {
    // optional: log / monitoring
    throw profileError;
  }
  revalidatePath("/");
  redirect("/signin");
}
