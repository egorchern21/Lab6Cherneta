import styles from "./ErrorMessage.module.css";

export default function ErrorMessage({ title = "Ошибка", message, action }) {
  return (
    <div className={styles.box} role="alert">
      <div className={styles.title}>{title}</div>
      <div className={styles.msg}>{message}</div>
      {action ? <div className={styles.action}>{action}</div> : null}
    </div>
  );
}
