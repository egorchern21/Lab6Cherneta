import { useState } from "react";
import styles from "./SearchBar.module.css";

export default function SearchBar({ initialCity = "", onSearch }) {
  const [city, setCity] = useState(initialCity);

  function submit(e) {
    e.preventDefault();
    const value = city.trim();
    if (!value) return;
    onSearch(value);
  }

  return (
    <form className={styles.form} onSubmit={submit}>
      <input
        className={styles.input}
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Введите город (например: Москва)"
        aria-label="Город"
      />
      <button className={styles.button} type="submit">
        Показать
      </button>
    </form>
  );
}
