import styles from "./WeatherCard.module.css";

function fmt(n) {
  if (typeof n !== "number" || Number.isNaN(n)) return "—";
  return `${Math.round(n)}°C`;
}

export default function WeatherCard({ data }) {
  const city = data?.name ?? "—";
  const country = data?.sys?.country ?? "";
  const temp = data?.main?.temp;
  const feels = data?.main?.feels_like;
  const humidity = data?.main?.humidity;
  const wind = data?.wind?.speed;
  const desc = data?.weather?.[0]?.description ?? "—";

  return (
    <section className={styles.card}>
      <div className={styles.top}>
        <div>
          <div className={styles.city}>
            {city} {country ? <span className={styles.country}>({country})</span> : null}
          </div>
          <div className={styles.desc}>{desc}</div>
        </div>
        <div className={styles.temp}>{fmt(temp)}</div>
      </div>

      <div className={styles.grid}>
        <div className={styles.item}>
          <span>Ощущается</span>
          <strong>{fmt(feels)}</strong>
        </div>
        <div className={styles.item}>
          <span>Влажность</span>
          <strong>{typeof humidity === "number" ? `${humidity}%` : "—"}</strong>
        </div>
        <div className={styles.item}>
          <span>Ветер</span>
          <strong>{typeof wind === "number" ? `${wind} м/с` : "—"}</strong>
        </div>
      </div>
    </section>
  );
}
