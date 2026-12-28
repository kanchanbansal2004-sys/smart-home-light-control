// Smart Home Light Control - browser-based simulation
// This project demonstrates how a smart lighting dashboard can work.
// It does not connect to physical lights or IoT hardware.

const roomCards = document.querySelectorAll(".room-card");
const toggles = document.querySelectorAll(".light-toggle");
const lightsOnLabel = document.getElementById("lightsOn");
const homeStatusLabel = document.getElementById("homeStatus");
const message = document.getElementById("message");

function updateDashboard() {
  let activeCount = 0;

  roomCards.forEach((card) => {
    const toggle = card.querySelector(".light-toggle");
    const state = card.querySelector(".state");

    if (toggle.checked) {
      activeCount += 1;
      card.classList.add("active");
      state.textContent = "ON";
    } else {
      card.classList.remove("active");
      state.textContent = "OFF";
    }
  });

  lightsOnLabel.textContent = activeCount;
  homeStatusLabel.textContent = activeCount === 0
    ? "All off"
    : activeCount === toggles.length ? "All on" : "Partial";
}

toggles.forEach((toggle) => {
  toggle.addEventListener("change", () => {
    const roomName = toggle.closest(".room-card").dataset.room;
    message.textContent = `${roomName} light is now ${toggle.checked ? "ON" : "OFF"}.`;
    updateDashboard();
  });
});

document.getElementById("allOn").addEventListener("click", () => {
  toggles.forEach((toggle) => { toggle.checked = true; });
  message.textContent = "All room lights are switched ON in the simulation.";
  updateDashboard();
});

document.getElementById("allOff").addEventListener("click", () => {
  toggles.forEach((toggle) => { toggle.checked = false; });
  message.textContent = "All room lights are switched OFF in the simulation.";
  updateDashboard();
});

updateDashboard();
