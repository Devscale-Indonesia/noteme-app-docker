import { getCurrentUser, logoutServerFn } from "#/features/auth/services";
import { createNote, deleteNote, getNotes } from "#/features/note/services";
import {
  createFileRoute,
  redirect,
  useNavigate,
  useRouter,
} from "@tanstack/react-router";
import { type FormEvent, useState } from "react";

export const Route = createFileRoute("/dashboard")({
  beforeLoad: async () => {
    const user = await getCurrentUser();
    if (!user) {
      throw redirect({ to: "/login" });
    }

    return { user };
  },
  loader: async ({ context }) => {
    const notes = await getNotes();
    return { user: context.user, notes };
  },
  component: RouteComponent,
});

function RouteComponent() {
  const navigate = useNavigate();
  const router = useRouter();
  const { user, notes } = Route.useLoaderData();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  async function logoutHandler() {
    await logoutServerFn();
    navigate({ to: "/" });
  }

  async function createHandler(e: FormEvent) {
    e.preventDefault();
    await createNote({ data: { title, content } });

    setTitle("");
    setContent("");
    // run the loader again to get the latest notes
    await router.invalidate();
  }

  async function deleteHandler(id: number) {
    await deleteNote({ data: { id } });
    await router.invalidate();
  }

  return (
    <div className="flex h-screen">
      <aside className="w-64 bg-neutral-100 border-r border-r-neutral-200 p-4 space-y-8">
        <div className="font-bold">Noteme.</div>
        <button
          type="button"
          onClick={logoutHandler}
          className="bg-rose-200 text-rose-600 font-medium block px-4 py-2 rounded-lg"
        >
          Logout
        </button>
      </aside>
      <main className="flex-1 p-8 space-y-6 overflow-y-auto">
        <h1 className="text-2xl font-bold">Hello {user.name}!</h1>

        <form onSubmit={createHandler} className="max-w-xl space-y-3">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Title"
            required
            className="border border-neutral-300 p-2 rounded-lg block w-full"
          />
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write your note..."
            required
            rows={3}
            className="border border-neutral-300 p-2 rounded-lg block w-full"
          />
          <button
            type="submit"
            className="bg-blue-600 px-4 py-2 rounded-lg text-white font-medium"
          >
            Add note
          </button>
        </form>

        <section className="max-w-xl space-y-3">
          {notes.length === 0 && (
            <p className="text-neutral-500">You don't have any notes yet.</p>
          )}
          {notes.map((note) => (
            <article
              key={note.id}
              className="border border-neutral-200 rounded-lg p-4 flex justify-between items-start gap-4"
            >
              <div>
                <h2 className="font-medium">{note.title}</h2>
                <p className="text-neutral-600 whitespace-pre-wrap">
                  {note.content}
                </p>
              </div>
              <button
                type="button"
                onClick={() => deleteHandler(note.id)}
                className="text-rose-600 text-sm font-medium"
              >
                Delete
              </button>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}
