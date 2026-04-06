const body = document.body;
const textDisplay = document.getElementById("color-name");
const colorContainer = document.querySelector(".box");

const colorLabels = {
  "#ff4d4d": "Merah",
  "#3498db": "Biru",
  "#2ecc71": "Hijau",
  "#2c3e50": "Hitam",
};

const updateUI = (colorHex) => {
  body.style.backgroundColor = colorHex;

  const colorName = colorLabels[colorHex] || colorHex;
  textDisplay.textContent = `Suasana saat ini: ${colorName}`;

  const isDarkColor = colorHex === "#2c3e50";
  textDisplay.style.color = isDarkColor ? "#ffffff" : "#666666";
};

colorContainer.addEventListener("click", (event) => {
  const target = event.target.closest(".circle");

  if (!target) return;

  const chosenColor = target.dataset.color;

  if (chosenColor) {
    updateUI(chosenColor);
  }
});
