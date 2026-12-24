const box = document.getElementById("subjectSearch"), status = document.getElementById("searchStatus");
const cards = [...document.querySelectorAll(".subject-card")];
box.addEventListener("input", () => {
  const words = box.value.toLowerCase().split(/\s+/).filter(Boolean);
  let shown = 0;
  cards.forEach(card => {
    const text = (card.querySelector("h3").textContent + " " + card.querySelector("p").textContent).toLowerCase();
    card.hidden = !words.every(w => text.includes(w));
    if (!card.hidden) shown++;
  });
  status.textContent = !words.length ? "" : shown ? `${shown} subject(s) found` : "No subject matches. Try another name or code.";
});
