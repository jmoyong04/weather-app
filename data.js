export async function getCityData(city) {
  city.toLowerCase();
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
