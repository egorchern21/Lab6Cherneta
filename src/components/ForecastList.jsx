import styles from "./ForecastList.module.css";

function toDayKey(dtTxt) {
  // dt_txt: "2025-12-26 12:00:00"
  if (!dtTxt) return "—";
  return dtTxt.slice(0, 10);
}

function pickDaily(list = []) {
  // Берём по одной записи ближе к 12:00 каждого дня
  const byDay = new Map();
  for (const item of list) {
    const day = toDayKey(item.dt_txt);
    const hour = item.dt_txt?.slice(11, 13);
    const score = hour ? Math.abs(Number(hour) - 12) : 99;

    if (!byDay.has(day) || score < byDay.get(day).score) {
      byDay.set(day, { score, item });
    }
  }
  return Array.from(byDay.entries())
    .sort((a, b) => (a[0] > b[0] ? 1 : -1))
    .slice(0, 5)
    .map(([, v]) => v.item);
}

export default function ForecastList({ data }) {
  const city = data?.city?.name ?? "—";
  const items = pickDaily(data?.list ?? []);

  return (
    <section className={styles.block}>
      <div className={styles.title}>Прогноз на 5 дней — {city}</div>

      <div className={styles.grid}>
        {items.map((it) => {
          const date = it.dt_txt?.slice(0, 10) ?? "—";
          const temp = typeof it?.main?.temp === "number" ? `${Math.round(it.main.temp)}°C` : "—";
          const desc = it?.weather?.[0]?.description ?? "—";
          const wind = typeof it?.wind?.speed === "number" ? `${it.wind.speed} м/с` : "—";
          const hum = typeof it?.main?.humidity === "number" ? `${it.main.humidity}%` : "—";

          return (
            <div key={it.dt} className={styles.card}>
              <div className={styles.date}>{date}</div>
              <div className={styles.temp}>{temp}</div>
              <div className={styles.desc}>{desc}</div>
              <div className={styles.meta}>
                <span>Ветер: {wind}</span>
                <span>Влажн.: {hum}</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
