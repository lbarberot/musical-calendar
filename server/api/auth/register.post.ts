import bcrypt from "bcryptjs";
import prisma from "~/server/utils/prisma";

export default defineEventHandler(async (event) => {
  const body = await readBody<{ username: string; password: string }>(event);
  const { username, password } = body;

  if (!username?.trim() || !password?.trim()) {
    throw createError({
      statusCode: 400,
      statusMessage: "Nom d'utilisateur et mot de passe requis",
    });
  }

  const existing = await prisma.user.findUnique({ where: { username } });
  if (existing) {
    throw createError({
      statusCode: 409,
      statusMessage: "Nom d'utilisateur déjà utilisé",
    });
  }

  const hashed = await bcrypt.hash(password, 10);

  await prisma.user.create({
    data: {
      username,
      password: hashed,
    },
  });

  return { message: "Inscription réussie" };
});
