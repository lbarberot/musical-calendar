import { getRouterParam } from "h3";
import { z } from "zod";
import prisma from "~/server/utils/prisma";
import { getUserFromSession } from "~/server/utils/session";

const paramsSchema = z.object({
  id: z.coerce.number().int().positive(),
});

export default defineEventHandler(async (event) => {
  // ✅ Validation params
  const parsed = paramsSchema.safeParse({
    id: getRouterParam(event, "id"),
  });

  if (!parsed.success) {
    throw createError({ statusCode: 400, statusMessage: "ID invalide" });
  }

  // ✅ Authentification
  const user = await getUserFromSession(event);
  if (!user) {
    throw createError({ statusCode: 401, statusMessage: "Non authentifié" });
  }

  // ✅ Fetch music liée à l’utilisateur connecté
  const music = await prisma.music.findUnique({
    where: {
      id: parsed.data.id,
    },
    include: {
      user: true,
    },
  });

  if (!music || music.userId !== user.id) {
    throw createError({
      statusCode: 403,
      statusMessage: "Accès interdit",
    });
  }

  return music;
});
