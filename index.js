const form = document.getElementById("convert-temprature-form");
const input = document.getElementById("temperature-input");
const toFehrenhite = document.getElementById("toFehrenhite");
const toCelsius = document.getElementById("toCelsius");
const result = document.getElementById("result");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (input.value == "") {
    result.textContent = "Please enter a value.";
  } else if (!toFehrenhite.checked && !toCelsius.checked) {
    result.textContent = "Please select a conversion type.";
  } else if (toFehrenhite.checked) {
    const fehrenhite = (input.value * 9) / 5 + 32;
    result.textContent = fehrenhite.toFixed(1) + " F°";
  } else if (toCelsius.checked) {
    const celsius = (input.value - 32) * (5 / 9);
    result.textContent = celsius.toFixed(1) + " C°";
  } else {
    result.textContent = "Please enter a value.";
  }
});
