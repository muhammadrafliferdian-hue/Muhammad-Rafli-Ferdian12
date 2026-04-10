const map = document.getElementById("map");
const logBox = document.getElementById("log");
const statCount = document.getElementById("stat-count");
const stats = { red: 0, blue: 0, green: 0 };

let currentColor = "red";

function setNextColor(color) {
  currentColor = color;
  addLog(`Brush color changed to ${color.toUpperCase()}`);
}

function addLog(message) {
  const entry = document.createElement("div");
  entry.textContent = `> ${new Date().toLocaleTimeString()}: ${message}`;
  logBox.prepend(entry);
}

function updateStats() {
  statCount.textContent = stats.red + stats.blue + stats.green;
  document.getElementById("stat-red").textContent = stats.red;
  document.getElementById("stat-blue").textContent = stats.blue;
  document.getElementById("stat-green").textContent = stats.green;
}

function placeMarker(event) {
  // Calculate position relative to the map div
  const rect = map.getBoundingClientRect();
  const x = event.clientX - rect.left - 8; // 8 is half width
  const y = event.clientY - rect.top - 8; // 8 is half height

  const marker = document.createElement("div");
  marker.className = `marker ${currentColor}`;
  marker.style.left = `${x}px`;
  marker.style.top = `${y}px`;

  // Marker interaction
  marker.onclick = (e) => {
    e.stopPropagation(); // Prevent adding another marker on click
    addLog(`Clicked ${currentColor} marker at [${Math.round(x)}, ${Math.round(y)}]`);
    marker.style.transform = "scale(2)";
    setTimeout(() => (marker.style.transform = ""), 200);
  };

  map.appendChild(marker);
  stats[currentColor]++;
  updateStats();
  addLog(`Added ${currentColor} marker at X:${Math.round(x)} Y:${Math.round(y)}`);
}

function clearMarkers() {
  const markers = document.querySelectorAll(".marker");
  markers.forEach((m) => m.remove());
  stats.red = 0;
  stats.blue = 0;
  stats.green = 0;
  updateStats();
  addLog("All markers cleared.");
}

function toggleLayer() {
  map.classList.toggle("night-mode");
  const isNight = map.classList.contains("night-mode");
  addLog(`Layer toggled: ${isNight ? "Night View" : "Day View"}`);
}

// Initial message
addLog("Welcome to Interactive Mini WebGIS.");
