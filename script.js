import { API_KEY } from './config.js';

document.addEventListener("DOMContentLoaded", () => {
    const searchIcon = document.getElementById("search");
    const cityInput = document.getElementById("cityInput");
    const cityDisplay = document.querySelector(".city");
    const weatherDisplay = document.querySelector(".weather");
    const humidDisplay = document.querySelector(".humid");
    const windSpeedDisplay = document.querySelector(".windSpeed");

    async function getWeatherByCity(cityName) {
        try {
            const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(cityName)}&appid=${API_KEY}&units=metric`;

            const response = await fetch(apiUrl);

            if (!response.ok) {
                throw new Error("City not found");
            }
            
            const data = await response.json();
            updateWeatherUI(data);

        } catch (err) {
            showError(err);
        }
    } 

    // Load weather by geolocation
    // function getWeatherByCoords(lat, lon) {
    //     const apiUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;

    //     fetch(apiUrl)
    //         .then(response => {
    //             if (!response.ok) throw new Error("Location weather not found");
    //             return response.json();
    //         })
    //         .then(updateWeatherUI)
    //         .catch(showError);
    // }

    async function getWeatherByCoords(lat, lon) {
        try {
            const apiUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;

            const response = await fetch(apiUrl);

            if(!response.ok) throw new Error("Location weather not found");
            
            const data = await response.json()

            updateWeatherUI(data);
            
        } catch (err) {
            showError(err);
        }
    }

    // Update UI with weather data
    function updateWeatherUI(data) {
        console.log(data);
        cityDisplay.textContent = data.name;
        weatherDisplay.textContent = `${Math.round(data.main.temp)}°C`;
        humidDisplay.textContent = `${data.main.humidity}%`;
        windSpeedDisplay.textContent = `${Math.round(data.wind.speed)} kmph`;
    }

    // Handle fetch errors
    function showError(error) {
        cityDisplay.textContent = "Not Found";
        weatherDisplay.textContent = "--°C";
        humidDisplay.textContent = "--%";
        windSpeedDisplay.textContent = "-- kmph";
        console.error(error.message);
    }

    // Search click event
    searchIcon.addEventListener("click", () => {
        const cityName = cityInput.value.trim();

        if (cityName === "") {
            cityInput.value = "";
            cityInput.placeholder = "City name cannot be empty!";
            cityInput.classList.add("warning");
            return;
        }

        cityInput.classList.remove("warning");
        cityInput.placeholder = "Enter city name";

        getWeatherByCity(cityName);
    });

    // Remove warning on input
    cityInput.addEventListener("input", () => {
        if (cityInput.classList.contains("warning")) {
            cityInput.placeholder = "Enter city name";
            cityInput.classList.remove("warning");
        }
    });

    // Get user's location on load
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            position => {
                const { latitude, longitude } = position.coords;
                getWeatherByCoords(latitude, longitude);
            },
            error => {
                console.warn("Geolocation failed or denied. Defaulting to a city.");
                getWeatherByCity("Ananthapuram"); // fallback
            }
        );
    } else {
        console.warn("Geolocation not supported. Using default.");
        getWeatherByCity("Ananthapuram");
    }
});
