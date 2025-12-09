import prisma from "~/server/utils/prisma";
import { requireUser } from "~/server/utils/session";

export default defineEventHandler(async (event) => {
  const user = await requireUser(event);

  const musics = await prisma.music.findMany({
    where: {
      userId: user.id,
    },
    include: {
      user: {
        select: { id: true, username: true },
      },
      likes: {
        include: {
          user: { select: { id: true, username: true } },
        },
      },
      highlights: {
        include: {
          user: { select: { id: true, username: true } },
        },
      },
    },
    orderBy: { day: "asc" },
  });

  return { musics };
});
