import styles from "./footer.module.css";
import Logo from "@/components/Logo/Logo.jsx";
import SearchForm from "@/components/SearchForm/SearchForm.jsx";
import { NavLink } from "react-router-dom";
import FooterLogo from "@/components/FooterLogo/FooterLogo.jsx";

export default function Footer() {
  return (
    <div className={styles["footer"]}>
      <div className={`container ${styles["footer__container"]}`}>
        <FooterLogo />
        <nav className={styles["footer__nav"]}>
          <ul>
            <li className={styles["footer__link"]}>
              <NavLink
                to={"/"}
                className={({ isActive }) => (isActive ? styles["active"] : "")}
              >
                Рецепты
              </NavLink>
            </li>
            <li className={styles["footer__link"]}>
              <NavLink
                to={"/about"}
                className={({ isActive }) => (isActive ? styles["active"] : "")}
              >
                О нас
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
}
