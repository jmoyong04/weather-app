import { getCityData, makeCity } from "./data";
import { City } from "./city";

const data = await getCityData("Minneapolis");
const cityModel = makeCity(data);
console.log(cityModel);
