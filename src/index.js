import { getCityData, makeCity } from "./data";
import "normalize.css";
import "./styles.css";
import { displayCity } from "./dom";

const req = require.context("./icons", false, /\.svg$/);
const icons = Object.fromEntries(
  req.keys().map((k) => [
    k.replace("./", "").replace(".svg", ""), // key: "clear-day"
    req(k), // value: actual URL
  ]),
);
export default icons;

getCityData("New York").then((raw) => {
  const city = makeCity(raw);
  displayCity(city);
});

const search = document.querySelector("button");
search.addEventListener("click", () => {
  const input = document.querySelector("#city-input");
  getCityData(input.value)
    .then((raw) => {
      const city = makeCity(raw);
      displayCity(city);
    })
    .catch(() => {
      alert("Pick a valid city name.");
      return;
    });
  input.value = "";
});
