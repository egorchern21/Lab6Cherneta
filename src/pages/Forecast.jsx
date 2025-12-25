import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getForecast } from "../api/openWeather.js";
import SearchBar from "../components/SearchBar.jsx";
import ForecastList from "../components/ForecastList.jsx";
import Loader from "../components/Loader.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";
import styles from "./Forecast.module.css";

export default function Forecast() {
  const { city: cityParam } = useParams();
  const navigate = useNavigate();
  const city = useMemo(() => decodeURIComponent(cityParam || ""), [cityParam]);

  const [data, setData] = useState(null);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    let alive = true;

    async function run() {
      setStatus("loading");
      setError("");
      setData(null);
      try {
        const res = await getForecast(city);
        if (!alive) return;
        setData(res);
        setStatus("success");
      } catch (e) {
        if (!alive) return;
        setError(e?.message ? String(e.message) : "Не удалось загрузить прогноз");
        setStatus("error");
      }
    }

    if (city) run();

    return () => {
      alive = false;
    };
  }, [city]);

  function onSearch(nextCity) {
    navigate(`/forecast/${encodeURIComponent(nextCity)}`);
  }

  return (
    <div className={styles.wrap}>
      <div className={styles.top}>
        <h2 className={styles.h2}>Прогноз</h2>
        <div className={styles.links}>
          <Link to={`/weather/${encodeURIComponent(city)}`}>← Текущая погода</Link>
        </div>
      </div>

      <SearchBar initialCity={city} onSearch={onSearch} />

      {status === "loading" ? <Loader label="Загружаю прогноз..." /> : null}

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

      {status === "success" && data ? <ForecastList data={data} /> : null}
    </div>
  );
}
