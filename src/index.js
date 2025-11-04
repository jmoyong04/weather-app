import { getCityData, makeCity } from "./data";

const submit = document.querySelector("button");
submit.addEventListener("click", async () => {
  const cityName = document.getElementById("city-name");
  const data = await getCityData(cityName.value);
  console.log(data);
  const newCity = makeCity(data);
  console.log(newCity);
});
