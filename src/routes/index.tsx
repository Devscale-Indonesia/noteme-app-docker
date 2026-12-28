import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <div className="flex h-screen flex-col items-center justify-center gap-6">
      <h1 className="text-4xl font-bold">Noteme.</h1>
      <p className="text-lg text-neutral-600">A simple place for your notes.</p>
      <div className="flex gap-3">
        <Link
          to="/login"
          className="bg-blue-600 px-4 py-2 rounded-lg text-white font-medium"
        >
          Login
        </Link>
        <Link
          to="/signup"
          className="border border-neutral-300 px-4 py-2 rounded-lg font-medium"
        >
          Sign up
        </Link>
      </div>
    </div>
  );
}
