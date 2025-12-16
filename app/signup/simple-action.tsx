"use server";

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export async function simpleSignUp(formData: FormData) {
  const supabase = await createClient();

  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  // Simple signup without email confirmation
  const { data, error } = await supabase.auth.signUp({
    email: email.trim(),
    password,
    options: {
      data: {
        email_confirm: false,
      },
    },
  });

  if (error) {
    console.error("Signup error:", error);
    return { error: error.message };
  }

  redirect("/signin");
}
