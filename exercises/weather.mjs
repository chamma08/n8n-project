const url =
  "https://api.open-meteo.com/v1/forecast?latitude=6.93&longitude=79.85&current=temperature_2m&timezone=Asia/Colombo";

try {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  console.log(`Colombo now: ${data.current.temperature_2m} °C`);
} catch (err) {
  console.error("Weather call failed:", err.message);
}
