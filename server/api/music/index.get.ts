import prisma from "~/server/utils/prisma";

export default defineEventHandler(async () => {
  const musics = await prisma.music.findMany({
    orderBy: { day: "asc" },
    include: {
      user: {
        select: {
          id: true,
          username: true,
        },
      },
    },
  });

  return { musics };
});
