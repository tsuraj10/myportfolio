import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import { ThemeContext } from "./ThemeContext";

const getInitialTheme = () => {
  const savedTheme = window.localStorage.getItem("suraj-portfolio-theme");
  if (savedTheme === "light" || savedTheme === "dark") return savedTheme;
  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
};

const Layout = () => {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    window.localStorage.setItem("suraj-portfolio-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    const changeTheme = () => {
      setTheme((current) => (current === "dark" ? "light" : "dark"));
    };

    if (document.startViewTransition) {
      document.startViewTransition(changeTheme);
      return;
    }

    changeTheme();
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div className="min-h-screen dynamic-bg" data-theme={theme}>
        <Outlet />
      </div>
    </ThemeContext.Provider>
  );
};

export default Layout;
