"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function updateProfile(formData: FormData) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Not authenticated");
  }

  const nama = formData.get("nama") as string;
  const alamat = formData.get("alamat") as string;
  const no_ktp = formData.get("no_ktp") as string;
  const foto = formData.get("foto") as File;

  let foto_url = null;

  // Upload foto if provided
  if (foto && foto.size > 0) {
    const fileExt = foto.name.split(".").pop();
    const filePath = `${user.id}/avatar.${fileExt}`;

    const { error: uploadError } = await supabase.storage
      .from("profiles")
      .upload(filePath, foto, {
        upsert: true,
      });

    if (uploadError) {
      console.error("Upload error:", uploadError);
      throw uploadError;
    }

    const {
      data: { publicUrl },
    } = supabase.storage.from("profiles").getPublicUrl(filePath);

    foto_url = publicUrl;
  }

  // Update profile data
  const updateData: any = {
    nama,
    alamat,
    no_ktp,
    updated_at: new Date().toISOString(),
  };

  if (foto_url) {
    updateData.foto_url = foto_url;
  }

  const { error } = await supabase.from("profiles").upsert({
    id: user.id,
    ...updateData,
  });

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/profile");
}
