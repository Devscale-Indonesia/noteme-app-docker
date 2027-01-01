import z from "zod";

export const CreateNoteSchema = z.object({
  title: z.string().min(1),
  content: z.string().min(1),
});

export const UpdateNoteSchema = z.object({
  id: z.number(),
  title: z.string().min(1),
  content: z.string().min(1),
});

export const DeleteNoteSchema = z.object({
  id: z.number(),
});
