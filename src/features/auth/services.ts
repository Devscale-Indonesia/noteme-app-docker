import { createServerFn } from "@tanstack/react-start";
import { LoginSchema, SignupSchema } from "./schema";
import { db } from "#/db/client";
import { userTable } from "#/db/schema";
import { eq } from "drizzle-orm";
import {
  createUserSession,
  deleteUserSession,
  getSessionUser,
} from "./session";

export const signupServerFn = createServerFn({ method: "POST" })
  .validator(SignupSchema)
  .handler(async ({ data }) => {
    const [user] = await db
      .select()
      .from(userTable)
      .where(eq(userTable.email, data.email));
    if (user) {
      throw new Error("User already registered!");
    }

    const hashedPassword = await Bun.password.hash(data.password);

    const [newUser] = await db
      .insert(userTable)
      .values({
        name: data.name,
        email: data.email,
        password: hashedPassword,
      })
      .returning();

    return {
      ok: true,
      message: `User ${newUser.email} registered successfully!`,
    };
  });

export const loginServerFn = createServerFn({ method: "POST" })
  .validator(LoginSchema)
  .handler(async ({ data }) => {
    const [user] = await db
      .select()
      .from(userTable)
      .where(eq(userTable.email, data.email));

    if (!user) {
      throw new Error("User is not found!");
    }

    const isPasswordValid = await Bun.password.verify(
      data.password,
      user.password,
    );

    if (!isPasswordValid) {
      throw new Error("Invalid Password");
    }

    // create session
    await createUserSession(user.id);

    return { ok: true };
  });

export const logoutServerFn = createServerFn({ method: "POST" }).handler(
  async () => {
    await deleteUserSession();
    return { ok: true };
  },
);

export const getCurrentUser = createServerFn().handler(async () => {
  return await getSessionUser();
});
