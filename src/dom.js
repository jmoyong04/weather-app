import icons from ".";
export function displayCity(city) {
  const name = document.querySelector(".city-name");
  const icon = document.getElementById("icon");
  const temp = document.querySelector(".temp");
  const conditions = document.querySelector(".conditions");
  const wind = document.querySelector(".wind-speed");
  const humidity = document.querySelector(".humidity-percent");
  name.textContent = city.name;
  icon.src = icons[city.icon];
  temp.textContent = ` ${city.temp}°F`;
  conditions.textContent = city.condition;
  wind.textContent = ` ${city.wind}mph`;
  humidity.textContent = ` ${city.humidity}%`;
}
