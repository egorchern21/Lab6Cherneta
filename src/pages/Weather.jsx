import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getCurrentWeather } from "../api/openWeather.js";
import SearchBar from "../components/SearchBar.jsx";
import WeatherCard from "../components/WeatherCard.jsx";
import Loader from "../components/Loader.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";
import styles from "./Weather.module.css";

export default function Weather() {
  const { city: cityParam } = useParams();
  const navigate = useNavigate();

  const city = useMemo(() => decodeURIComponent(cityParam || ""), [cityParam]);

  const [data, setData] = useState(null);
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [error, setError] = useState("");

  useEffect(() => {
    let alive = true;

    async function run() {
      setStatus("loading");
      setError("");
      setData(null);
      try {
        const res = await getCurrentWeather(city);
        if (!alive) return;
        setData(res);
        setStatus("success");
      } catch (e) {
        if (!alive) return;
        setError(e?.message ? String(e.message) : "Не удалось загрузить погоду");
        setStatus("error");
      }
    }

    if (city) run();

    return () => {
      alive = false;
    };
  }, [city]);

  function onSearch(nextCity) {
    navigate(`/weather/${encodeURIComponent(nextCity)}`);
  }

  return (
    <div className={styles.wrap}>
      <div className={styles.top}>
        <h2 className={styles.h2}>Текущая погода</h2>
        <div className={styles.links}>
          <Link to={`/forecast/${encodeURIComponent(city)}`}>Прогноз на 5 дней →</Link>
        </div>
      </div>

      <SearchBar initialCity={city} onSearch={onSearch} />

      {status === "loading" ? <Loader label="Загружаю погоду..." /> : null}

      {status === "error" ? (
        <ErrorMessage
          message={error}
          action={
            <div className={styles.actions}>
              <Link to="/">← На главную</Link>
            </div>
          }
        />
      ) : null}

      {status === "success" && data ? <WeatherCard data={data} /> : null}
    </div>
  );
}
