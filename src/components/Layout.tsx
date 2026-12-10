import { Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Sidebar } from "./Sidebar";
import { Footer } from "./Footer";
import styles from "./Layout.module.css";

export function Layout() {
  const { pathname } = useLocation();

  // Start each page at the top when navigating.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className={styles.page}>
      <a className="skip-link" href="#main">
        skip to content
      </a>
      <Sidebar />
      <main id="main" tabIndex={-1} className={styles.main}>
        <Outlet />
        <Footer />
      </main>
    </div>
  );
}
