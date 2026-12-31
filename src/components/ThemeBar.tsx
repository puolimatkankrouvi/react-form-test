import { use } from "react";
import { ThemeContext } from "../themeContext";

export default function ThemeBar() {
    const themeContext = use(ThemeContext);

    return <nav>
        <button onClick={themeContext.toggleTheme}>{themeContext.theme}</button>
    </nav>
}