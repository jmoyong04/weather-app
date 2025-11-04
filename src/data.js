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
  const city = new City(
    data.resolvedAddress,
    data.currentConditions.conditions,
    data.currentConditions.temp,
    data.currentConditions.windspeed,
    data.currentConditions.humidity,
    data.currentConditions.icon,
  );
  return city;
}
