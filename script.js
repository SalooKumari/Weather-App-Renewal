// ===========================
// OpenWeather API Key
// ===========================

const apiKey = "d96428495b8fae44fc6709a0dddec7d5"; 

const cityInput = document.getElementById("city");
const searchBtn = document.getElementById("searchBtn");
const locationBtn = document.getElementById("locationBtn");
const loading = document.getElementById("loading");

// ===========================
// Search Button
// ===========================

searchBtn.addEventListener("click", () => {

    if(cityInput.value.trim() !== ""){
        getWeather(cityInput.value);
    }

});

// Enter Key Search

cityInput.addEventListener("keypress",(e)=>{

    if(e.key==="Enter"){
        getWeather(cityInput.value);
    }

});

// ===========================
// Weather By City
// ===========================

async function getWeather(city){

loading.style.display="block";

try{

const response=await fetch(

`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`

);

const data=await response.json();

loading.style.display="none";

if(data.cod!=200){

alert("City Not Found");

return;

}

displayWeather(data);

}

catch(error){

loading.style.display="none";

alert("Something Went Wrong");

}

}

// ===========================
// Current Location
// ===========================

locationBtn.addEventListener("click",()=>{

navigator.geolocation.getCurrentPosition(success,error);

});

function success(position){

const lat=position.coords.latitude;

const lon=position.coords.longitude;

getWeatherByLocation(lat,lon);

}

function error(){

alert("Location Permission Denied");

}

async function getWeatherByLocation(lat,lon){

loading.style.display="block";

const response=await fetch(

`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`

);

const data=await response.json();

loading.style.display="none";

displayWeather(data);

}

// ===========================
// Display Weather
// ===========================

function displayWeather(data){

document.getElementById("cityName").innerHTML=

`${data.name}`;

document.getElementById("temp").innerHTML=

`${Math.round(data.main.temp)}°C`;

document.getElementById("condition").innerHTML=

data.weather[0].description;

document.getElementById("humidity").innerHTML=

data.main.humidity+" %";

document.getElementById("wind").innerHTML=

data.wind.speed+" km/h";

document.getElementById("feels").innerHTML=

Math.round(data.main.feels_like)+" °C";

document.getElementById("pressure").innerHTML=

data.main.pressure+" hPa";

document.getElementById("visibility").innerHTML=

(data.visibility/1000)+" km";

document.getElementById("country").innerHTML=

data.sys.country;

// Country Flag
document.getElementById("flag").src =
`https://flagcdn.com/64x48/${data.sys.country.toLowerCase()}.png`;

// Weather Icon

document.getElementById("icon").src=

`https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;

// Sunrise

let sunrise=new Date(data.sys.sunrise*1000);

document.getElementById("sunrise").innerHTML=

sunrise.toLocaleTimeString();

// Sunset

let sunset=new Date(data.sys.sunset*1000);

document.getElementById("sunset").innerHTML=

sunset.toLocaleTimeString();

changeBackground(data.weather[0].main);
getForecast(data.name);


}
// ======================
// 5 DAY FORECAST
// ======================

async function getForecast(city){

    const response = await fetch(
    `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${apiKey}`
    );

    const data = await response.json();

    displayForecast(data);

}

function displayForecast(data){

    const forecast = document.getElementById("forecast");

    forecast.innerHTML = "";

    const daily = [];

    data.list.forEach(item => {

        if(item.dt_txt.includes("12:00:00")){

            daily.push(item);

        }

    });

    daily.forEach(day => {

        forecast.innerHTML += `

        <div class="forecast-card">

        <h3>${new Date(day.dt_txt).toLocaleDateString("en-US",{weekday:"short"})}</h3>

        <img src="https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png">

        <h2>${Math.round(day.main.temp)}°C</h2>

        <p>${day.weather[0].main}</p>

        </div>

        `;

    });

}
function changeBackground(weather){

if(weather=="Clear"){

document.body.style.background="linear-gradient(135deg,#f6d365,#fda085)";

}

else if(weather=="Clouds"){

document.body.style.background="linear-gradient(135deg,#bdc3c7,#2c3e50)";

}

else if(weather=="Rain"){

document.body.style.background="linear-gradient(135deg,#4b79a1,#283e51)";

}

else if(weather=="Snow"){

document.body.style.background="linear-gradient(135deg,#E6DADA,#274046)";

}

else{

document.body.style.background="linear-gradient(135deg,#2193b0,#6dd5ed)";

}

}

// ===========================
// Dynamic Background
// ===========================

function changeBackground(weather){

if(weather=="Clear"){

document.body.style.background=

"linear-gradient(135deg,#f6d365,#fda085)";

}

else if(weather=="Clouds"){

document.body.style.background=

"linear-gradient(135deg,#bdc3c7,#2c3e50)";

}

else if(weather=="Rain"){

document.body.style.background=

"linear-gradient(135deg,#4b79a1,#283e51)";

}

else if(weather=="Snow"){

document.body.style.background=

"linear-gradient(135deg,#E6DADA,#274046)";

}

else if(weather=="Thunderstorm"){

document.body.style.background=

"linear-gradient(135deg,#232526,#414345)";

}

else{

document.body.style.background=

"linear-gradient(135deg,#2193b0,#6dd5ed)";

}

}

// ===========================
// Dark Mode
// ===========================

const mode=document.getElementById("mode");

mode.addEventListener("click",()=>{

document.body.classList.toggle("dark");

if(document.body.classList.contains("dark")){

mode.innerHTML="☀️ Light Mode";

}

else{

mode.innerHTML="🌙 Dark Mode";

}

});