async function getWeather() {
  const city = document.getElementById("cityInput").value;

  if (!city) {
    alert("Please enter a city");
    return;
  }

  try {
    const res = await fetch(`http://localhost:5000/weather/${city}`);
    const data = await res.json();

    document.getElementById("weatherDisplay").innerText =
      `City: ${data.city}\nTemperature: ${data.temperature} °C`;
  } catch (error) {
    document.getElementById("weatherDisplay").innerText =
      "Error fetching weather data";
  }
}
