import { useEffect, useState } from "react";

type Theme = "light" | "dark";

function currentlyDark(): boolean {
  const forced = document.documentElement.getAttribute("data-theme");
  if (forced === "dark") return true;
  if (forced === "light") return false;
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export function useTheme() {
  const [dark, setDark] = useState<boolean>(() =>
    typeof window === "undefined" ? false : currentlyDark(),
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
  }, [dark]);

  const toggle = () => setDark((d) => !d);
  const theme: Theme = dark ? "dark" : "light";
  return { theme, toggle };
}
