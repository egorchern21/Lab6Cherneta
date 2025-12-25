const API_KEY = import.meta.env.VITE_OWM_API_KEY;

const BASE = "https://api.openweathermap.org/data/2.5";

async function fetchJson(url) {
  const res = await fetch(url);
  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    const msg = data?.message ? String(data.message) : `HTTP ${res.status}`;
    throw new Error(msg);
  }

  return data;
}

export async function getCurrentWeather(city) {
  if (!API_KEY) {
    throw new Error("Нет API-ключа. Добавьте VITE_OWM_API_KEY в .env и перезапустите npm run dev.");
  }

  const url = new URL(`${BASE}/weather`);
  url.searchParams.set("q", city);
  url.searchParams.set("appid", API_KEY);
  url.searchParams.set("units", "metric");
  url.searchParams.set("lang", "ru");

  return fetchJson(url.toString());
}

export async function getForecast(city) {
  if (!API_KEY) {
    throw new Error("Нет API-ключа. Добавьте VITE_OWM_API_KEY в .env и перезапустите npm run dev.");
  }

  const url = new URL(`${BASE}/forecast`);
  url.searchParams.set("q", city);
  url.searchParams.set("appid", API_KEY);
  url.searchParams.set("units", "metric");
  url.searchParams.set("lang", "ru");

  return fetchJson(url.toString());
}
