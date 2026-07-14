const apiKey = "b38ca9309f252ec9efc6e7c4d0b3243d";

const cityInput = document.getElementById("city");
const searchBtn = document.getElementById("searchBtn");

const weather = document.getElementById("weather");
const loading = document.getElementById("loading");
const error = document.getElementById("error");

searchBtn.addEventListener("click", getWeather);

cityInput.addEventListener("keypress", function(event){
    if(event.key === "Enter"){
        getWeather();
    }
});

async function getWeather(){

    const city = cityInput.value.trim();

    if(city === ""){
        alert("Please enter a city name.");
        return;
    }

    weather.style.display = "none";
    error.style.display = "none";
    loading.style.display = "block";

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try{

        const response = await fetch(url);

        if(!response.ok){
            throw new Error("City not found");
        }

        const data = await response.json();

        document.getElementById("cityName").innerHTML =
        `${data.name}, ${data.sys.country}`;

        document.getElementById("temperature").innerHTML =
        `${Math.round(data.main.temp)}°C`;

        document.getElementById("description").innerHTML =
        capitalize(data.weather[0].description);

        document.getElementById("feelsLike").innerHTML =
        `${Math.round(data.main.feels_like)}°C`;

        document.getElementById("humidity").innerHTML =
        `${data.main.humidity}%`;

        document.getElementById("wind").innerHTML =
        `${data.wind.speed} m/s`;

        document.getElementById("pressure").innerHTML =
        `${data.main.pressure} hPa`;

        const icon =
        `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;

        document.getElementById("icon").src = icon;

        loading.style.display = "none";
        error.style.display = "none";
        weather.style.display = "block";

        cityInput.value="";

    }

    catch(err){

        loading.style.display="none";
        weather.style.display="none";
        error.style.display="block";

    }

}

function capitalize(text){

    return text
        .split(" ")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");

}