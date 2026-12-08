// js/services/apiService.js

const WEATHER_URL =
  "https://api.open-meteo.com/v1/forecast?latitude=-5.36&longitude=105.31&current_weather=true";
const QUOTE_URL = "https://dummyjson.com/quotes/random";
const TODOS_URL = "https://jsonplaceholder.typicode.com/todos?_limit=5";

const WEATHER_LABELS = {
  0: "Cerah",
  1: "Cerah Berawan",
  2: "Berawan Sebagian",
  3: "Mendung",
  45: "Berkabut",
  48: "Kabut Tebal",
  51: "Gerimis Ringan",
  61: "Hujan Ringan",
  63: "Hujan Sedang",
  65: "Hujan Lebat",
  80: "Hujan Lokal",
  95: "Badai Petir"
};

export const getWeatherLabel = (code) => WEATHER_LABELS[code] || "Cuaca Berubah";

export async function fetchIteraWeather() {
  try {
    const response = await fetch(WEATHER_URL);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const data = await response.json();
    const { temperature, windspeed, weathercode, time } = data.current_weather;
    return {
      ok: true,
      temperature,
      windspeed,
      condition: getWeatherLabel(weathercode),
      time
    };
  } catch (error) {
    return {
      ok: false,
      error: error.message
    };
  }
}

export async function fetchDailyQuote() {
  try {
    const response = await fetch(QUOTE_URL);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const { quote, author } = await response.json();
    return {
      ok: true,
      quote,
      author
    };
  } catch (error) {
    return {
      ok: false,
      quote: "Konsistensi kecil setiap hari menghasilkan pencapaian besar.",
      author: "Fallback Lokal",
      error: error.message
    };
  }
}

export async function fetchSampleTodos() {
  try {
    const response = await fetch(TODOS_URL);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const todos = await response.json();
    return {
      ok: true,
      todos
    };
  } catch (error) {
    return {
      ok: false,
      error: error.message,
      todos: []
    };
  }
}
