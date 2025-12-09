export const useAuth = () => {
  const user = useState<User | null>("user", () => null);

  const fetchSession = async () => {
    const data = await $fetch("/api/auth/session", {
      credentials: "include",
    });
    user.value = data.user;
  };

  const login = async (payload: { username: string; password: string }) => {
    await $fetch("/api/auth/login", {
      method: "POST",
      body: payload,
      credentials: "include",
    });
    await fetchSession();
  };

  const logout = async () => {
    await $fetch("/api/auth/logout", {
      method: "POST",
      credentials: "include",
    });
    user.value = null;
  };

  return { user, fetchSession, login, logout };
};
