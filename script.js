let correctColor = "";
function getRandomColor() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return `rgb(${r}, ${g}, ${b})`;
}

function startGame() {
  const boxes = document.getElementById("boxes");
  const colorDisplay = document.getElementById("colorCode");
  const result = document.getElementById("result");

  boxes.innerHTML = "";
  result.textContent = "Choose the correct color!";

  const colors = [];
  for (let i = 0; i < 6; i++) {
    colors.push(getRandomColor());
  }

  correctColor = colors[Math.floor(Math.random() * colors.length)];
  colorDisplay.textContent = correctColor.toUpperCase();

  colors.forEach(color => {
    const box = document.createElement("div");
    box.classList.add("color-box");
    box.style.backgroundColor = color;
    box.onclick = () => {
      if (color === correctColor) {
        result.textContent = "🎉 Correct!";
      } else {
        result.textContent = "❌ Try Again!";
      }
    };
    boxes.appendChild(box);
  });
}

startGame();



