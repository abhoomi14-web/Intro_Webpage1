
const cityInput = document.getElementById("cityInput");
const searchButton = document.getElementById("searchButton");
const locationButton = document.getElementById("locationButton");

const errorMessage = document.getElementById("errorMessage");
const loadingMessage = document.getElementById("loadingMessage");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const feelsLike = document.getElementById("feelsLike");
const weatherDescription = document.getElementById("weatherDescription");
const weatherIcon = document.getElementById("weatherIcon");

const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("windSpeed");
const precipitation = document.getElementById("precipitation");

const forecastContainer = document.getElementById("forecastContainer");


// Convert weather codes into descriptions and emojis
function getWeatherInfo(code) {

    if (code === 0) {
        return { description: "Clear Sky", icon: "☀️", type: "sunny" };
    }

    if (code === 1 || code === 2) {
        return { description: "Partly Cloudy", icon: "🌤️", type: "sunny" };
    }

    if (code === 3) {
        return { description: "Overcast", icon: "☁️", type: "cloudy" };
    }

    if ([45, 48].includes(code)) {
        return { description: "Foggy", icon: "🌫️", type: "cloudy" };
    }

    if ([51, 53, 55, 56, 57].includes(code)) {
        return { description: "Drizzle", icon: "🌦️", type: "rainy" };
    }

    if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) {
        return { description: "Rainy", icon: "🌧️", type: "rainy" };
    }

    if ([71, 73, 75, 77, 85, 86].includes(code)) {
        return { description: "Snowy", icon: "❄️", type: "snowy" };
    }

    if ([95, 96, 99].includes(code)) {
        return { description: "Thunderstorm", icon: "⛈️", type: "rainy" };
    }

    return { description: "Unknown", icon: "🌡️", type: "default" };
}


// Search for a city using Open-Meteo geocoding API
async function searchCity(city) {

    if (!city.trim()) {
        showError("Please enter a city name.");
        return;
    }

    clearMessages();
    setLoading("Searching for city...");

    try {

        const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Unable to search for this city.");
        }

        const data = await response.json();

        if (!data.results || data.results.length === 0) {
            throw new Error("City not found. Please check the spelling.");
        }

        const location = data.results[0];

        await getWeather(
            location.latitude,
            location.longitude,
            location.name,
            location.country || ""
        );

    } catch (error) {

        showError(error.message);

    } finally {

        setLoading("");
    }
}


// Fetch real-time weather data
async function getWeather(latitude, longitude, name, country) {

    clearMessages();
    setLoading("Getting latest weather...");

    try {

        const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=3`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Unable to fetch weather data.");
        }

        const data = await response.json();

        displayWeather(data, name, country);

    } catch (error) {

        showError(error.message);

    } finally {

        setLoading("");
    }
}


// Display current weather
function displayWeather(data, name, country) {

    const current = data.current;

    const info = getWeatherInfo(current.weather_code);

    cityName.textContent = country
        ? `${name}, ${country}`
        : name;

    temperature.textContent = Math.round(current.temperature_2m);
    feelsLike.textContent = Math.round(current.apparent_temperature);

    weatherDescription.textContent = info.description;
    weatherIcon.textContent = info.icon;

    humidity.textContent = current.relative_humidity_2m + "%";

    windSpeed.textContent =
        Math.round(current.wind_speed_10m) + " km/h";

    precipitation.textContent =
        current.precipitation + " mm";

    // Change page background
    document.body.className = info.type;

    // Display forecast
    displayForecast(data.daily);
}


// Display 3-day forecast
function displayForecast(daily) {

    forecastContainer.innerHTML = "";

    daily.time.forEach((date, index) => {

        const info = getWeatherInfo(daily.weather_code[index]);

        const day = new Date(date + "T12:00:00")
            .toLocaleDateString("en-US", { weekday: "short" });

        const maxTemp = Math.round(daily.temperature_2m_max[index]);
        const minTemp = Math.round(daily.temperature_2m_min[index]);

        const card = document.createElement("div");

        card.className = "forecast-card";

        card.innerHTML = `
            <p>${day}</p>
            <span>${info.icon}</span>
            <h3>${maxTemp}°C</h3>
            <small>Low: ${minTemp}°C</small>
            <small>${info.description}</small>
        `;

        forecastContainer.appendChild(card);

    });
}


// Show error message
function showError(message) {
    errorMessage.textContent = message;
}


// Show loading message
function setLoading(message) {
    loadingMessage.textContent = message;
}


// Clear messages
function clearMessages() {
    errorMessage.textContent = "";
    loadingMessage.textContent = "";
}


// Search button event
searchButton.addEventListener("click", () => {

    searchCity(cityInput.value);

});


// Search using Enter key
cityInput.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {
        searchCity(cityInput.value);
    }

});


// Get user's current location
locationButton.addEventListener("click", () => {

    clearMessages();

    if (!navigator.geolocation) {
        showError("Geolocation is not supported by your browser.");
        return;
    }

    setLoading("Getting your location...");

    navigator.geolocation.getCurrentPosition(

        async (position) => {

            const latitude = position.coords.latitude;
            const longitude = position.coords.longitude;

            await getWeather(
                latitude,
                longitude,
                "Your Current Location",
                ""
            );

        },

        (error) => {

            setLoading("");

            if (error.code === error.PERMISSION_DENIED) {
                showError("Location permission was denied.");
            } else {
                showError("Unable to get your current location.");
            }

        }

    );

});
