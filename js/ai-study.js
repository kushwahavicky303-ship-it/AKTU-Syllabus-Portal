(() => {
  const form = document.getElementById("chatForm");
  const input = document.getElementById("questionInput");
  const messages = document.getElementById("chatMessages");
  const subject = document.getElementById("subjectSelect");
  const send = document.getElementById("sendBtn");
  const modeLabel = document.getElementById("modeLabel");
  const modes = {learn:"Learn a concept",exam:"AKTU exam preparation",code:"Programming help"};
  let currentMode = "learn";

  function addMessage(text, type) {
    const item = document.createElement("div");
    item.className = "ai-message " + type;
    item.textContent = text;
    messages.appendChild(item);
    messages.scrollTop = messages.scrollHeight;
  }
  function resetWelcome() {
    messages.innerHTML = '<div class="ai-welcome"><div class="ai-welcome-icon">✦</div><h2>What would you like to learn today?</h2><p>I\'m here to help you understand topics clearly. Choose a suggestion or type your own question.</p><div class="ai-suggestions"><button type="button" class="ai-suggestion">Explain DBMS normalization with an example</button><button type="button" class="ai-suggestion">Teach me BFS and DFS step by step</button><button type="button" class="ai-suggestion">Explain cloud computing in simple words</button><button type="button" class="ai-suggestion">Help me understand Java OOP concepts</button></div></div>';
  }
  messages.addEventListener("click", event => {
    const suggestion = event.target.closest(".ai-suggestion");
    if (suggestion) { input.value = suggestion.textContent.trim(); input.focus(); }
  });
  document.querySelectorAll(".ai-mode").forEach(button => button.addEventListener("click", () => {
    document.querySelectorAll(".ai-mode").forEach(mode => mode.classList.remove("active"));
    button.classList.add("active");
    currentMode = button.dataset.mode;
    modeLabel.textContent = modes[currentMode];
    input.placeholder = currentMode === "exam" ? "Ask for an AKTU exam-style answer..." : currentMode === "code" ? "Ask a programming or coding question..." : "Ask any academic question...";
  }));
  form.addEventListener("submit", event => {
    event.preventDefault();
    const question = input.value.trim();
    if (!question) return;
    if (messages.querySelector(".ai-welcome")) messages.innerHTML = "";
    addMessage(question, "user");
    addMessage("The chat interface is ready. The secure AI backend connection is the next setup step, so I won't display a made-up AI answer. Your question is ready to be sent once the model service is configured.", "system");
    input.value = "";
    input.focus();
  });
  const newChatButton = document.getElementById("newChatBtn");
  const clearChatButton = document.getElementById("clearChatBtn");
  if (newChatButton) newChatButton.addEventListener("click", () => { resetWelcome(); input.value = ""; });
  if (clearChatButton) clearChatButton.addEventListener("click", () => { resetWelcome(); input.value = ""; });
})();