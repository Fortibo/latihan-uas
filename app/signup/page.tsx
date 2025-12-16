"use client";

import { signUp } from "./action";
// import { simpleSignUp } from "./simple-action";

export default function Signup() {
  return (
    <div className="h-screen flex items-center justify-center">
      <form
        action={signUp}
        method="POST"
        className="border rounded-xl p-6 flex flex-col gap-4 w-80"
      >
        <h1 className="text-2xl font-bold text-center">Sign Up</h1>
        <p className=""> please check email if you registers</p>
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
          Register
        </button>
      </form>
    </div>
  );
}
