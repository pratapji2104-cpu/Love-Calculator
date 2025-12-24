function calculateLove() {
  let name1 = document.getElementById("name1").value.trim();
  let name2 = document.getElementById("name2").value.trim();
  let result = document.getElementById("result");
  let progressBar = document.getElementById("progress-bar");

  if (name1 === "" || name2 === "") {
    result.innerHTML = "❗ Please enter both names";
    return;
  }

  let lovePercent = Math.floor(Math.random() * 101);
  let message = "";

  if (lovePercent > 80) {
    message = "Perfect match 💖";
    progressBar.classList.add("glow");   // add glow
  } else {
    progressBar.classList.remove("glow"); // remove glow if not high
    if (lovePercent > 50) {
      message = "Good chance 😍";
    } else if (lovePercent > 30) {
      message = "Friendzone vibes 😅";
    } else {
      message = "Better luck next time 💔";
    }
  }

  // Animate progress bar
  progressBar.style.width = lovePercent + "%";

  // Fade-in effect for result
  result.style.opacity = 0;
  result.innerHTML =
    name1 + " ❤️ " + name2 +
    "<br>Love Percentage: " + lovePercent + "%" +
    "<br>" + message;
  setTimeout(() => result.style.opacity = 1, 100);

  // Trigger floating hearts
  for (let i = 0; i < 5; i++) {
    setTimeout(showHeart, i * 500);
  }
}

function showHeart() {
  let heart = document.createElement("div");
  heart.className = "heart";
  heart.innerHTML = "❤️";

  // ✅ random horizontal position inside the box
  let box = document.querySelector(".box");
  heart.style.left = Math.random() * (box.offsetWidth - 30) + "px";
  heart.style.bottom = "0px"; // start at bottom of box

  box.appendChild(heart);

  setTimeout(() => heart.remove(), 3000);
}