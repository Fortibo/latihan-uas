import { signIn } from "./action";
import Link from "next/link";

export default function Signin() {
  return (
    <div className="h-screen flex items-center justify-center">
      <form
        action={signIn}
        className="border rounded-xl p-6 flex flex-col gap-4 w-80"
      >
        <h1 className="text-2xl font-bold text-center">Sign In</h1>

        <div className="flex flex-col gap-1">
          <label htmlFor="email">Email</label>
          <input
            name="email"
            id="email"
            type="email"
            required
            className="border rounded-lg p-2"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="password">Password</label>
          <input
            name="password"
            id="password"
            type="password"
            required
            className="border rounded-lg p-2"
          />
        </div>

        <button type="submit" className="bg-blue-600 text-white rounded-lg p-2">
          Sign In
        </button>

        <p className="text-center text-sm">
          Don't have an account?{" "}
          <Link href="/signup" className="text-blue-600 hover:underline">
            Sign up
          </Link>
        </p>
      </form>
    </div>
  );
}