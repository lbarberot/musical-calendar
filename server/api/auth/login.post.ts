import bcrypt from "bcryptjs";
import prisma from "~/server/utils/prisma";

export default defineEventHandler(async (event) => {
  // Parse body
  const body = await readBody<{ username: string; password: string }>(event);
  const { username, password } = body;

  // Find user by username
  const user = await prisma.user.findUnique({
    where: { username },
  });

  if (!user) {
    throw createError({
      statusCode: 401,
      statusMessage: "Invalid credentials",
    });
  }

  // Compare password with hash
  const isValid = await bcrypt.compare(password, user.password);
  if (!isValid) {
    throw createError({
      statusCode: 401,
      statusMessage: "Invalid credentials",
    });
  }

  // Sign JWT
  const session = await prisma.session.create({
    data: {
      userId: user.id,
      expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7), // 7 jours
    },
  });

  // Set l'ID de session dans un cookie
  setCookie(event, "session_token", session.id, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
    sameSite: "lax",
  });

  return { message: "Login successful" };
});
