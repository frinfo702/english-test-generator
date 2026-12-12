import { Link } from "react-router-dom";
import button from "../components/ui/Button.module.css";
import styles from "./NotFoundPage.module.css";

const linkClass = (variant: "primary" | "secondary") =>
  [button.btn, button[variant], button.md].join(" ");

export function NotFoundPage() {
  return (
    <section className={styles.page}>
      <title>404 · English Test Practice</title>
      <h1 className={styles.title}>Page not found</h1>
      <div className={styles.actions}>
        <Link to="/" className={linkClass("primary")}>
          Home
        </Link>
        <Link to="/practice" className={linkClass("secondary")}>
          Practice
        </Link>
      </div>
    </section>
  );
}
