// -------------------------------- //
// --------- Session utils -------- //
// -------------------------------- //

import { H3Event, getCookie } from "h3";
import prisma from "~/server/utils/prisma";
import type { UserBase } from "~/types/User";

// -------------------------------- //
// --- Get user from session_token //
// -------------------------------- //

export const getUserFromSession = async (
  event: H3Event
): Promise<UserBase | null> => {
  const sessionToken = getCookie(event, "session_token");
  if (!sessionToken) return null;

  const session = await prisma.session.findUnique({
    where: { id: sessionToken },
    include: { user: true },
  });

  if (!session || !session.user) return null;

  const now = new Date();
  if (session.expiresAt < now) return null;

  // Adapt server-side Prisma user to API-safe shape
  const { id, username, createdAt } = session.user;

  return {
    id,
    username,
    createdAt: createdAt.toISOString(), // match string type
  };
};

// -------------------------------- //
// --------- Require user --------- //
// -------------------------------- //

export const requireUser = async (event: H3Event): Promise<UserBase> => {
  const user = await getUserFromSession(event);

  console.log("[DEBUG] user from session:", user); // 👈 ajoute ça

  if (!user || !user.id) {
    throw createError({ statusCode: 401, statusMessage: "Non authentifié" });
  }

  return user;
};
