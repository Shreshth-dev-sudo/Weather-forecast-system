// Part 1: Define Constants (API Key and DOM Elements)

const apiKey = "4674e747b4932e79e1eba9a587e642e3"; // <<< PASTE YOUR KEY HERE
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

// Get DOM elements
const searchBox = document.getElementById("city-input");
const searchBtn = document.getElementById("search-btn");
const weatherDetails = document.getElementById("weather-details");
const errorMsg = document.getElementById("error-msg");


// Part 2: Create the Main Function to Fetch Data

async function checkWeather(city) {
    try {
        // 1. Fetch data from the API
        const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
        const data = await response.json();

        // 2. Handle Errors (e.g., City Not Found)
        if (response.status == 404) {
            errorMsg.style.display = "block";
            weatherDetails.style.display = "none";
            return; // Stop the function here
        }

        // 3. Hide error, show weather details
        errorMsg.style.display = "none";
        weatherDetails.style.display = "block";

        // 4. Update the DOM elements with API data
        document.querySelector(".city").innerHTML = data.name;
        document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
        document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
        document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";

        // 5. Update the weather icon (Requires images in a folder named 'images')
        const weatherCondition = data.weather[0].main.toLowerCase();
        const iconElement = document.querySelector(".weather-icon");
        
        if (weatherCondition === "clouds") {
            iconElement.src = "images/clouds.png";
        } else if (weatherCondition === "clear") {
            iconElement.src = "images/clear.png";
        } else if (weatherCondition === "rain") {
            iconElement.src = "images/rain.png";
        } else if (weatherCondition === "drizzle") {
            iconElement.src = "images/drizzle.png";
        } else if (weatherCondition === "mist" || weatherCondition === "haze") {
            iconElement.src = "images/mist.png";
        } else {
            iconElement.src = "images/default.png";
        }
        
    } catch (error) {
        console.error("Fetch error: ", error);
        errorMsg.style.display = "block";
        errorMsg.innerHTML = "An error occurred while fetching data.";
        weatherDetails.style.display = "none";
    }
}


// Part 3: Connect the Search Button with Event Listeners (This is the second block you asked about)

searchBtn.addEventListener("click", () => {
    // Only call the function if the input field is not empty
    if (searchBox.value.trim() !== "") {
        checkWeather(searchBox.value);
    }
});

// Optional: Allow search by pressing 'Enter' key
searchBox.addEventListener("keypress", (event) => {
    if (event.key === "Enter" && searchBox.value.trim() !== "") {
        checkWeather(searchBox.value);
    }
});