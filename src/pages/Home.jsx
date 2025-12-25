import { useNavigate } from "react-router-dom";
import SearchBar from "../components/SearchBar.jsx";
import styles from "./Home.module.css";

export default function Home() {
  const navigate = useNavigate();

  function go(city) {
    navigate(`/weather/${encodeURIComponent(city)}`);
  }

  return (
    <div className={styles.wrap}>
      <h1 className={styles.h1}>Погода по городу</h1>
      <p className={styles.p}>
        Веб-приложение разработано в учебных целях с применением библиотеки React.
        В проекте реализована маршрутизация между страницами и получение данных
        о погоде с использованием технологии fetch.
      </p>


      <div className={styles.card}>
        <div className={styles.label}>Начни с поиска города:</div>
        <SearchBar onSearch={go} />
        <div className={styles.hints}>
          Примеры: <button onClick={() => go("Москва")}>Москва</button>{" "}
          <button onClick={() => go("Казань")}>Казань</button>{" "}
          <button onClick={() => go("Saint Petersburg")}>Saint Petersburg</button>
        </div>
      </div>
    </div>
  );
}
