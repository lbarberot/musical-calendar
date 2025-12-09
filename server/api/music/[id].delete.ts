import { z } from "zod";
import prisma from "~/server/utils/prisma";
import { getUserFromSession } from "~/server/utils/session";

const paramsSchema = z.object({
  id: z.coerce.number().int().positive(),
});

export default defineEventHandler(async (event) => {
  const id = Number(getRouterParam(event, "id"));
  const parsed = paramsSchema.safeParse({ id });

  if (!parsed.success) {
    throw createError({ statusCode: 400, statusMessage: "ID invalide" });
  }

  const user = getUserFromSession(event);
  if (!user) {
    throw createError({ statusCode: 401, statusMessage: "Non authentifié" });
  }

  const existing = await prisma.music.findUnique({
    where: { id: parsed.data.id },
  });

  if (!existing || existing.userId !== user.id) {
    throw createError({ statusCode: 403, statusMessage: "Accès interdit" });
  }

  await prisma.music.delete({ where: { id: parsed.data.id } });

  return { success: true };
});
