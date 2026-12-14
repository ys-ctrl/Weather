const APIUrl = `https://api.weatherapi.com/v1`;
const endPoint = `/forecast.json`;
const APIKey =`9f7267f2221f428382b134850261911`;
const rowdata = document.querySelector("#container");
let weatherData = {};
search = document.querySelector("#search");

//Exepression functions

const dateDetails = (dates) => {
    
   const date = new Date(dates);
   let weekday = date.toLocaleDateString("en-US", {
    weekday:"short",
   });
   let day = date.toLocaleDateString("en-US",{
    day: "2-digit"
   });
   let month = date.toLocaleDateString("en-US",{
    month:"short"
   });
   
   
   
   
   return {weekday,day,month};
}

const displayWeatherData = (list) => {
    
    let bb =``;
    for (let i = 0; i < list.length; i++) {

        const {weekday,day,month} = dateDetails(list[i].date)
        
        
        bb +=  `
        <div class=" col-md-4">
                        <div class="card fw-semibold">
                                ${ i === 0 ? `<div class="d-flex justify-content-between align-items-center fs-2 px-2 ">
                                    <p>${weekday}</p>
                                    <p>${day}${month}</p>` : `<div class="text-center fs-2 px-2">
                                    <p class="text-center">${weekday}</p>`} 
                                </div>
                                ${i===0 ? `<p class="text-start px-2 fs-2 fw-semibold">${weatherData.location.name}</p>` : ``}
                                <div class="d-flex flex-column justify-content-between align-items-center fs-4">
                                    ${i === 0 ? `<p class="display-2 fw-bold">${weatherData.current.feelslike_c}&deg;c</p>
                                    <img src="https:${weatherData.current.condition.icon}" alt="${weatherData.current.condition.text}">
                                    <p class="text-center fs-3">${weatherData.current.condition.text}</p>`
                                     : `
                                    <img src="https:${weatherData.forecast.forecastday[i].day.condition.icon}" alt="${weatherData.forecast.forecastday[i].day.condition.text}">
                                    <p class="text-center fs-3">${weatherData.forecast.forecastday[i].day.maxtemp_c}&deg;c</p>
                                    <p class="text-center fs-3">${weatherData.forecast.forecastday[i].day.mintemp_c}&deg;c</p>
                                    <p class="text-center fs-3">${weatherData.forecast.forecastday[i].day.condition.text}</p>
                                    `}
                                </div>
                                ${i == 0 ? `<div class="d-flex justify-content-between align-items-center py-2">
                                    <span>
                                        <i class="fa-solid fa-umbrella"></i>
                                        ${weatherData.forecast.forecastday[0].day.daily_chance_of_rain}%
                                    </span>
                                     <span>
                                        <i class="fa-solid fa-wind"></i>
                                        ${weatherData.current.wind_kph}KM/H
                                    </span>
                                     <span>
                                        <i class="fa-solid fa-compass"></i>
                                        ${weatherData.current.wind_dir}
                                    </span>

                                </div>` : ``}

                            
                        </div>
                    </div> `
                    ;

        
    }
    rowdata.innerHTML = bb;
}
const getWeatherData = async (city = "cairo") => {
    if (city.length == 0) {
        getWeatherData()
    }
    if (city.length < 3) {
        return;
    }
    try {
      let res = await fetch(`${APIUrl}${endPoint}?key=${APIKey}&q=${city}&days=3`)

      if (!res.ok) {
        switch (res.status) {
            case 400:{
                throw new Error(`${await res.text()}`);  
            }    
            case 500:{
                throw new Error(`Server error`);  

            }
            default :{
                throw new Error(`Something went wrong`);
            }   
        }
        
      }
      


      res = await res.json();
      weatherData = res
      
      displayWeatherData(weatherData.forecast.forecastday)
    } catch (error) {
        console.log(error);
        
    }
}

search.addEventListener("input", (e) => {
   getWeatherData(e.target.value)
})

window.navigator.geolocation.getCurrentPosition((success)=>{
    getWeatherData(`${success.coords.latitude},${success.coords.longitude}`)
       
}, () =>{
getWeatherData()
})