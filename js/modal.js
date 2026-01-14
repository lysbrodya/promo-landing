// открытие модалок
document.querySelector(".login").addEventListener("click", () => {
  document.getElementById("loginModal").style.display = "block";
});

document.querySelector(".registration").addEventListener("click", () => {
  document.getElementById("registrationModal").style.display = "block";
});

// закрытие модалок
document.querySelectorAll(".close").forEach((btn) => {
  btn.addEventListener("click", () => {
    const modalId = btn.getAttribute("data-close");
    document.getElementById(modalId).style.display = "none";
  });
});

// закрытие по клику вне окна
window.addEventListener("click", (e) => {
  document.querySelectorAll(".modal").forEach((modal) => {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  });
});

const modalBonus = document.getElementById("bonusModal");
const closeBtn = modalBonus.querySelector(".close"); // <-- исправил
const bonusBtn = document.querySelector(".btn-bonus");

bonusBtn.addEventListener("click", () => {
  modalBonus.style.display = "block";
  makeMoneyRain();
});

closeBtn.addEventListener("click", () => {
  modalBonus.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target === modalBonus) modalBonus.style.display = "none";
});

// "дождь из денег"
function makeMoneyRain() {
  for (let i = 0; i < 24; i++) {
    const money = document.createElement("div");
    money.className = "money";
    money.textContent = "💵";
    money.style.left = Math.random() * 100 + "vw";
    money.style.fontSize = 16 + Math.random() * 20 + "px";
    money.style.animationDuration = 2 + Math.random() * 3 + "s";
    document.body.appendChild(money);
    setTimeout(() => money.remove(), 6000);
  }
}
