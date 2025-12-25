import styles from "./Loader.module.css";

export default function Loader({ label = "Загрузка..." }) {
  return (
    <div className={styles.wrap} role="status" aria-live="polite">
      <div className={styles.spinner} />
      <div className={styles.text}>{label}</div>
    </div>
  );
}
