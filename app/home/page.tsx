"use client";

import { updateProfile } from "./action";

export default function Home() {
  return (
    <form
      action={updateProfile}
      encType="multipart/form-data"
      className="p-6 flex flex-col gap-4 max-w-md"
    >
      <h1 className="text-xl font-bold">Edit Profile</h1>

      <input
        name="nama"
        placeholder="Nama Lengkap"
        className="border rounded-lg p-2"
      />

      <input
        name="alamat"
        placeholder="Alamat"
        className="border rounded-lg p-2"
      />

      <input
        name="no_ktp"
        placeholder="No KTP"
        className="border rounded-lg p-2"
      />

      <input
        type="file"
        name="foto"
        accept="image/*"
        className="border rounded-lg p-2"
      />

      <button className="bg-green-600 text-white rounded-lg p-2">Simpan</button>
    </form>
  );
}
