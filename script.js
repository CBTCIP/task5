const apiKey = 'API_KEY';

async function getWeather() {
  const city = document.getElementById('cityInput').value;
  if (!city) {
    alert("Please enter a city name.");
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("City not found");

    const data = await response.json();
    document.getElementById('location').textContent = `${data.name}, ${data.sys.country}`;
    document.getElementById('temperature').textContent = `🌡️ Temperature: ${data.main.temp}°C`;
    document.getElementById('condition').textContent = `☁️ Condition: ${data.weather[0].description}`;
    document.getElementById('humidity').textContent = `💧 Humidity: ${data.main.humidity}%`;
    document.getElementById('weatherInfo').classList.remove('hidden');
  } catch (error) {
    alert(error.message);
  }
}
