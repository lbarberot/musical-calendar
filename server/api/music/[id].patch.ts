import { getRouterParam, readBody } from "h3";
import { z } from "zod";
import prisma from "~/server/utils/prisma";
import { getUserFromSession } from "~/server/utils/session";

// -------------------------------- //
// --------- Validation ----------- //
// -------------------------------- //

const paramsSchema = z.object({
  id: z.coerce.number().int().positive(),
});

const bodySchema = z.object({
  title: z.string().min(1).optional(),
  comment: z.string().optional(),
  url: z.string().url().optional(), // Valide que c’est une URL
});

export default defineEventHandler(async (event) => {
  const parsedParams = paramsSchema.safeParse({
    id: getRouterParam(event, "id"),
  });
  const body = await readBody(event);
  const parsedBody = bodySchema.safeParse(body);

  if (!parsedParams.success || !parsedBody.success) {
    throw createError({ statusCode: 400, statusMessage: "Requête invalide" });
  }

  const id = parsedParams.data.id;

  // -------------------------------- //
  // --------- Auth & Rights -------- //
  // -------------------------------- //

  const user = await getUserFromSession(event);
  if (!user) {
    throw createError({ statusCode: 401, statusMessage: "Non authentifié" });
  }

  const existing = await prisma.music.findUnique({ where: { id } });

  if (!existing || existing.userId !== user.id) {
    throw createError({ statusCode: 403, statusMessage: "Accès interdit" });
  }

  // -------------------------------- //
  // ---------- Update row ---------- //
  // -------------------------------- //

  const updated = await prisma.music.update({
    where: { id },
    data: {
      title: parsedBody.data.title,
      comment: parsedBody.data.comment,
      youtubeUrl: parsedBody.data.url,
    },
  });

  return updated;
});
