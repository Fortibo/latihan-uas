import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { updateProfile } from "./action";

export default async function Profile() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/signin");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-2xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Profile</h1>
          <form action="/api/auth/signout" method="post">
            <button className="bg-red-600 text-white px-4 py-2 rounded-lg">
              Sign Out
            </button>
          </form>
        </div>

        <form action={updateProfile} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="nama" className="block text-sm font-medium mb-2">
                Nama Lengkap
              </label>
              <input
                name="nama"
                id="nama"
                type="text"
                defaultValue={profile?.nama || ""}
                className="w-full border rounded-lg p-3"
                required
              />
            </div>

            <div>
              <label
                htmlFor="no_ktp"
                className="block text-sm font-medium mb-2"
              >
                No KTP
              </label>
              <input
                name="no_ktp"
                id="no_ktp"
                type="text"
                defaultValue={profile?.no_ktp || ""}
                className="w-full border rounded-lg p-3"
                required
              />
            </div>
          </div>

          <div>
            <label htmlFor="alamat" className="block text-sm font-medium mb-2">
              Alamat
            </label>
            <textarea
              name="alamat"
              id="alamat"
              rows={3}
              defaultValue={profile?.alamat || ""}
              className="w-full border rounded-lg p-3"
              required
            />
          </div>

          <div>
            <label htmlFor="foto" className="block text-sm font-medium mb-2">
              Foto Profile
            </label>
            {profile?.foto_url && (
              <div className="mb-4">
                <p className="text-sm text-gray-600 mb-2">Foto saat ini:</p>
                <img
                  src={profile.foto_url}
                  alt="Profile"
                  className="w-32 h-32 object-cover rounded-lg border"
                />
              </div>
            )}
            <input
              name="foto"
              id="foto"
              type="file"
              accept="image/*"
              className="w-full border rounded-lg p-3"
            />
            <p className="text-xs text-gray-500 mt-1">
              Upload foto baru untuk mengganti foto profil
            </p>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium"
          >
            Update Profile
          </button>
        </form>
      </div>
    </div>
  );
}
