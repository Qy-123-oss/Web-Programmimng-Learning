document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('weatherForm');
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const city = document.getElementById('cityInput').value.trim();
        if (city) {
            try {
                const weatherData = await getWeather(city);
                displayWeather(weatherData);
            } catch (error) {
                alert('Error fetching weather data. Please try again.');
            }
        }
    });
});

async function getWeather(city) {
    const response = await fetch("weather.json");
    if (!response.ok) {
        throw new Error('Network response was not ok');
    }
    const jsonStr = await response.json();
    const data = jsonStr.data;
    return data.find(item=>{
       return item.name === city;
    });
}

function displayWeather(data) {
    const cityName = document.getElementById('cityName');
    const temperature = document.getElementById('temperature');
    const humidity = document.getElementById('humidity');
    const windSpeed = document.getElementById('windSpeed');

    cityName.textContent = `City: ${data.name}`;
    temperature.textContent = `Temperature: ${data.main.temp}°C`;
    humidity.textContent = `Humidity: ${data.main.humidity}%`;
    windSpeed.textContent = `Wind Speed: ${data.wind.speed} m/s`;
}
