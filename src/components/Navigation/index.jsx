import { useState } from "react";
import styles from "./navigation.module.css";

const Navigation = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className={styles.nav}>
      <div className={styles.logo}></div>

      <ul className={`${styles.menu} ${open ? styles.active : ""}`}>
        <li>HOME</li>
        <li>WOMEN'S</li>
        <li>MEN'S</li>
        <li>SHOP</li>
        <li>PAGES</li>
        <li>BLOG</li>
        <li>CONTACT</li>
      </ul>

      <div
        className={styles.hamburger}
        onClick={() => setOpen(!open)}
      >
        ☰
      </div>
    </nav>
  );
};

export default Navigation;