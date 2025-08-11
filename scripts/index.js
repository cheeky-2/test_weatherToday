const weatherData = [
    { city: "Seoul", temp: "24°C", desc: "맑음" },
    { city: "Busan", temp: "20°C", desc: "흐림" },
    { city: "Jeju", temp: "22°C", desc: "비" },
];
const newWeatherBtn = document.querySelector('header button');
const cityName = document.querySelector('.city');
const temperature = document.querySelector('.temperature');
const weatherImg = document.querySelector('.weather_icon img');
const weatherText = document.querySelector('.weather_text');
const descriptionWeather = document.querySelector('.weather_description em');
newWeatherBtn.addEventListener('click',()=>{
    const randomNum = Math.floor(Math.random()*3);
    function changeWeather(){
        cityName.textContent = weatherData[randomNum].city;
        temperature.textContent = weatherData[randomNum].temp;
        weatherText.textContent = weatherData[randomNum].desc;
        descriptionWeather.textContent = weatherData[randomNum].desc;
    }
    if(randomNum == 0){
        changeWeather();
        weatherImg.src = './images/sunny_icon.png';
    }else if(randomNum == 1){
        changeWeather();
        weatherImg.src = './images/cloudy_icon.png'
    }else if(randomNum == 2){
        changeWeather();
        weatherImg.src = './images/rain_icon.png'
    }
})
