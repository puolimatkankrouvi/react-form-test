import { createContext } from "react";
import { IThemeContextValue } from "./interfaces/themeContextValue";

export const defaultTheme = "light";

export const ThemeContext = createContext<IThemeContextValue>({
  theme: defaultTheme,
  toggleTheme() {},
});
