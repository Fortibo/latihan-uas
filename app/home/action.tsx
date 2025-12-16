"use server";

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

// import { createSupabaseServer } from "@/lib/supabase/server";

export async function updateProfile(formData: FormData) {
  const supabase = await createClient();

  const nama = formData.get("nama") as string;
  const alamat = formData.get("alamat") as string;
  const no_ktp = formData.get("no_ktp") as string;
  const foto = formData.get("foto") as File;

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Unauthorized");

  let foto_url: string | null = null;

  if (foto && foto.size > 0) {
    const path = `${user.id}/${foto.name}`;

    await supabase.storage
      .from("profile-photos")
      .upload(path, foto, { upsert: true });

    const { data } = supabase.storage.from("profile-photos").getPublicUrl(path);

    foto_url = data.publicUrl;
  }
  const { error } = await supabase
    .from("profiles")
    .update({
      nama,
      alamat,
      no_ktp,
      ...(foto_url && { foto_url }),
    })
    .eq("id", user.id);

  redirect("/home");
}
