import prisma from "~/server/utils/prisma";

export default defineEventHandler(async (event) => {
  try {
    // Test de connexion
    await prisma.$queryRaw`SELECT 1`;

    // Compte les utilisateurs
    const userCount = await prisma.user.count();

    return {
      status: "ok",
      database: "connected",
      users: userCount,
    };
  } catch (error) {
    return {
      status: "error",
      message: error.message,
    };
  }
});
