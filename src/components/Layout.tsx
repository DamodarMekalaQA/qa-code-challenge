import { Link, NavLink, Outlet } from "react-router-dom";
import ThemeSelector from "@features/settings/components/ThemeSelector";
import { useSelector } from "react-redux";
import { selectTheme } from "@features/settings/state/settingsSelectors";

export default function Layout() {
  const theme = useSelector(selectTheme);
  return (
    <div className="app" data-theme={{ theme }}>
      <header className="header">
        <Link to="/" className="brand">
          Pokédex
        </Link>
        <nav className="nav">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/settings">Settings</NavLink>
        </nav>
        <div className="spacer" />
        <label className="theme-toggle">
          Theme:
          <ThemeSelector />
        </label>
      </header>
      <main className="main">
        <Outlet />
      </main>
    </div>
  );
}
