import { db } from "#/db/client";
import { sessionTable, userTable } from "#/db/schema";
import {
  deleteCookie,
  getCookie,
  getRequestProtocol,
  setCookie,
} from "@tanstack/react-start/server";
import { and, eq, gt } from "drizzle-orm";
import { COOKIE_NAME, SESSION_DURATION } from "./constant";

export async function createUserSession(userId: number) {
  const token = crypto.randomUUID();
  const expiresAt = new Date(Date.now() + SESSION_DURATION);

  await db.insert(sessionTable).values({
    id: token,
    userId,
    expiresAt,
  });

  setCookie(COOKIE_NAME, token, {
    httpOnly: true,
    secure: getRequestProtocol() === "https",
    sameSite: "lax",
    path: "/",
    expires: expiresAt,
  });
}

export async function getSessionUser() {
  const token = getCookie(COOKIE_NAME);
  if (!token) return null;

  // never select the password here, this result is sent to the browser
  const [user] = await db
    .select({
      id: userTable.id,
      name: userTable.name,
      email: userTable.email,
    })
    .from(sessionTable)
    .innerJoin(userTable, eq(sessionTable.userId, userTable.id))
    .where(
      and(eq(sessionTable.id, token), gt(sessionTable.expiresAt, new Date())),
    );

  return user ?? null;
}

export async function requireUser() {
  const user = await getSessionUser();
  if (!user) {
    throw new Error("You are not logged in!");
  }

  return user;
}

export async function deleteUserSession() {
  const token = getCookie(COOKIE_NAME);
  if (!token) return;

  await db.delete(sessionTable).where(eq(sessionTable.id, token));
  deleteCookie(COOKIE_NAME, { path: "/" });
}
