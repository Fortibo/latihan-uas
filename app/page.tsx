import Link from "next/link";

export default function Home() {
  return (
    <div className="h-screen flex items-center justify-center">
      <div className="text-center space-y-6">
        <h1 className="text-4xl font-bold">Profile Website</h1>
        <p className="text-gray-600">Kelola profil diri Anda dengan mudah</p>

        <div className="space-x-4">
          <Link
            href="/signin"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg inline-block"
          >
            Sign In
          </Link>
          <Link
            href="/signup"
            className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg inline-block"
          >
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  );
}
