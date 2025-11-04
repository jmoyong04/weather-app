import { City } from "./city";
export async function getCityData(city) {
  try {
    const response = await fetch(
      `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}?key=6ZNMTQVKRF9QBU9VLJQWLMWUN`,
    );
    const data = await response.json();
    return data;
  } catch {
    console.log("could not resolve request");
  }
}
export function makeCity(data) {
  const roundedTemp = Math.round(data.currentConditions.temp);
  const roundedWind = Math.round(data.currentConditions.windspeed);
  const roundedHumidity = Math.round(data.currentConditions.humidity);
  const [cityPart] = data.resolvedAddress.split(",");
  const formattedName = cityPart
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join(" ");
  const city = new City(
    formattedName,
    data.currentConditions.conditions,
    roundedTemp,
    roundedWind,
    roundedHumidity,
    data.currentConditions.icon,
  );
  return city;
}
