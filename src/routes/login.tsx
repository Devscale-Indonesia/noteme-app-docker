import { loginServerFn } from "#/features/auth/services";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { type FormEvent, useState } from "react";

export const Route = createFileRoute("/login")({
  component: RouteComponent,
});

function RouteComponent() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function loginHandler(e: FormEvent) {
    e.preventDefault();
    setError("");

    try {
      await loginServerFn({ data: { email, password } });
      navigate({ to: "/dashboard" });
    } catch (err) {
      setError((err as Error).message);
    }
  }

  return (
    <div className="grid grid-cols-2 h-screen">
      <section className="bg-blue-700" />
      <section className="flex justify-center items-center ">
        <form onSubmit={loginHandler} className="w-100 space-y-3">
          <h1 className="text-2xl font-bold">Login</h1>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            type="email"
            required
            className="border border-neutral-300 shadow-2xl shadow-neutral-300 p-2 rounded-lg block w-full"
          />
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            type="password"
            required
            minLength={8}
            maxLength={32}
            className="border border-neutral-300 shadow-2xl shadow-neutral-300 p-2 rounded-lg block w-full"
          />
          {error && <p className="text-rose-600 text-sm">{error}</p>}
          <button
            type="submit"
            className="bg-blue-600 px-4 py-2 rounded-lg text-white font-medium w-full"
          >
            Login
          </button>
          <div>
            Don't have an account?{" "}
            <Link to="/signup" className="text-blue-500 font-medium">
              Sign up
            </Link>
          </div>
        </form>
      </section>
    </div>
  );
}
