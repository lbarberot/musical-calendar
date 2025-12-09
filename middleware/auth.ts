import jwt from "jsonwebtoken";

export default defineEventHandler((event) => {
  const token = getCookie(event, "session_token");
  if (!token) {
    throw createError({ statusCode: 401, statusMessage: "Unauthorized" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as {
      id: number;
      username: string;
    };
    event.context.user = decoded;
  } catch (err) {
    console.error(err);
    throw createError({ statusCode: 401, statusMessage: "Invalid token" });
  }
});
