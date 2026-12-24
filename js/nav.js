const menu = document.getElementById("hubMenu"), nav = document.getElementById("hubNav");
function setMenu(open) { nav.classList.toggle("open", open); menu.setAttribute("aria-expanded", open); }
menu.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });
