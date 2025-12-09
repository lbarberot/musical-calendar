import { z } from "zod";
import prisma from "~/server/utils/prisma";
import { requireUser } from "~/server/utils/session";

const schema = z.object({
  title: z.string().min(1, "Le titre est requis"),
  youtubeUrl: z.string().min(1, "L'URL YouTube est requise"),
  comment: z.string().optional(),
  day: z.number().int().min(1).max(24, "Le jour doit être entre 1 et 24"),
});

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event);
    const parsed = schema.safeParse(body);

    if (!parsed.success) {
      console.error("Validation failed:", parsed.error.format());
      throw createError({
        statusCode: 400,
        statusMessage: "Champs invalides",
        data: parsed.error.format(),
      });
    }

    const user = await requireUser(event);

    if (!user?.id) {
      throw createError({ statusCode: 401, statusMessage: "Non authentifié" });
    }

    const { title, youtubeUrl, comment, day } = parsed.data;

    const music = await prisma.music.create({
      data: {
        title,
        youtubeUrl,
        comment: comment || "",
        day,
        userId: user.id,
      },
      include: {
        user: {
          select: { id: true, username: true },
        },
      },
    });

    return { music };
  } catch (error: any) {
    console.error("POST /api/music error:", error);

    // Ne pas re-throw les erreurs déjà gérées
    if (error.statusCode) {
      throw error;
    }

    throw createError({ statusCode: 500, statusMessage: "Erreur serveur" });
  }
});
