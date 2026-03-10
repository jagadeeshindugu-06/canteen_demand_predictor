import axios from "axios";

const api = axios.create({
  baseURL: "/api",
  headers: { "Content-Type": "application/json" },
});

export async function predictDemand(data) {
  const res = await api.post("/predict", {
    day_of_week: data.dayOfWeek,
    meal_time: data.mealTime,
    weather: data.weather,
    special_event: data.specialEvent,
    food_item: data.foodItem,
  });
  return res.data;
}

export async function getInsights() {
  const res = await api.get("/insights");
  return res.data;
}

export async function getCharts(type) {
  const endpoints = {
    "demand-by-day": "/charts/demand-by-day",
    "demand-by-meal": "/charts/demand-by-meal",
    trends: "/charts/trends",
  };
  const res = await api.get(endpoints[type] || "/charts/demand-by-day");
  return res.data;
}

export async function uploadCSV(file) {
  const form = new FormData();
  form.append("file", file);
  const res = await api.post("/upload", form, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
}

export async function trainModel() {
  const res = await api.post("/train");
  return res.data;
}
