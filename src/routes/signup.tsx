import { signupServerFn } from "#/features/auth/services";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { type FormEvent, useState } from "react";

export const Route = createFileRoute("/signup")({
  component: RouteComponent,
});

function RouteComponent() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function signupHandler(e: FormEvent) {
    e.preventDefault();
    setError("");

    try {
      await signupServerFn({ data: { name, email, password } });
      navigate({ to: "/login" });
    } catch (err) {
      setError((err as Error).message);
    }
  }

  return (
    <div className="grid grid-cols-2 h-screen">
      <section className="bg-blue-700" />
      <section className="flex justify-center items-center ">
        <form onSubmit={signupHandler} className="w-100 space-y-3">
          <h1 className="text-2xl font-bold">Sign up</h1>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Name"
            required
            className="border border-neutral-300 shadow-2xl shadow-neutral-300 p-2 rounded-lg block w-full"
          />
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
            type="password"
            placeholder="Password"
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
            Sign up
          </button>
          <div>
            Already have an account?{" "}
            <Link to="/login" className="text-blue-500 font-medium">
              Login
            </Link>
          </div>
        </form>
      </section>
    </div>
  );
}
