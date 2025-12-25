import { NavLink } from "react-router-dom";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div className={styles.brand}>WeatherLab</div>

        <nav className={styles.nav}>
          <NavLink className={({ isActive }) => (isActive ? styles.active : styles.link)} to="/">
            Главная
          </NavLink>
          <NavLink className={({ isActive }) => (isActive ? styles.active : styles.link)} to="/about">
            О проекте
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
