import { createServerFn } from "@tanstack/react-start";
import { CreateNoteSchema, DeleteNoteSchema, UpdateNoteSchema } from "./schema";
import { db } from "#/db/client";
import { noteTable } from "#/db/schema";
import { requireUser } from "#/features/auth/session";
import { and, desc, eq } from "drizzle-orm";

export const getNotes = createServerFn().handler(async () => {
  const user = await requireUser();

  return await db
    .select()
    .from(noteTable)
    .where(eq(noteTable.userId, user.id))
    .orderBy(desc(noteTable.id));
});

export const createNote = createServerFn({ method: "POST" })
  .validator(CreateNoteSchema)
  .handler(async ({ data }) => {
    const user = await requireUser();

    await db.insert(noteTable).values({
      title: data.title,
      content: data.content,
      userId: user.id,
    });

    return { ok: true };
  });

export const updateNote = createServerFn({ method: "POST" })
  .validator(UpdateNoteSchema)
  .handler(async ({ data }) => {
    const user = await requireUser();

    await db
      .update(noteTable)
      .set({ title: data.title, content: data.content })
      .where(and(eq(noteTable.id, data.id), eq(noteTable.userId, user.id)));

    return { ok: true };
  });

export const deleteNote = createServerFn({ method: "POST" })
  .validator(DeleteNoteSchema)
  .handler(async ({ data }) => {
    const user = await requireUser();

    await db
      .delete(noteTable)
      .where(and(eq(noteTable.id, data.id), eq(noteTable.userId, user.id)));

    return { ok: true };
  });
