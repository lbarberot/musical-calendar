// composables/useTheme.ts
export const useTheme = () => {
  const theme = useState<"light" | "dark" | "system">("theme", () => "system");

  const applyTheme = (value: "light" | "dark" | "system") => {
    const html = document.documentElement;
    theme.value = value;

    if (value === "system") {
      html.removeAttribute("data-theme");
    } else {
      html.setAttribute("data-theme", value);
    }

    localStorage.setItem("theme", value);
  };

  onMounted(() => {
    const saved = localStorage.getItem("theme") as
      | "light"
      | "dark"
      | "system"
      | null;
    applyTheme(saved ?? "system");
  });

  return { theme, applyTheme };
};
