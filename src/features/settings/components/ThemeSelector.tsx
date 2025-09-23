import { useDispatch, useSelector } from "react-redux";
import { selectTheme } from "../state/settingsSelectors";
import { setTheme } from "../state/settingsSlice";

export default function ThemeSelector() {
  const dispatch = useDispatch();

  const theme = useSelector(selectTheme);

  const handleThemeChange = (newTheme: "light" | "dark") => {
    dispatch(setTheme(newTheme));
  };

  return (
    <select
      value={theme}
      onChange={(e) => handleThemeChange(e.target.value as "light" | "dark")}
    >
      <option value="light">Light</option>
      <option value="dark">Dark</option>
    </select>
  );
}
