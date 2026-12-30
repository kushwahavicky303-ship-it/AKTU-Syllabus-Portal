(() => {
  const app = document.querySelector(".study-app");
  const form = document.getElementById("chatForm");
  const input = document.getElementById("questionInput");
  const messages = document.getElementById("chatMessages");
  const welcome = document.getElementById("studyWelcome");
  const historyList = document.getElementById("chatHistoryList");
  const openSidebar = document.getElementById("openStudySidebar");
  const closeSidebar = document.getElementById("closeStudySidebar");
  const backdrop = document.getElementById("studySidebarBackdrop");
  const storageKey = "aktuStudyConversationsV1";
  let chats = [];
  let activeId = null;
  try { chats = JSON.parse(localStorage.getItem(storageKey) || "[]"); if (!Array.isArray(chats)) chats = []; } catch (_) { chats = []; }

  function persist() { try { localStorage.setItem(storageKey, JSON.stringify(chats)); } catch (_) {} }
  function currentChat() { return chats.find(chat => chat.id === activeId); }
  function renderHistory() {
    historyList.innerHTML = "";
    if (!chats.length) { historyList.innerHTML = '<p class="study-empty-history">Your conversations will appear here.</p>'; return; }
    chats.slice().reverse().forEach(chat => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "study-history-item" + (chat.id === activeId ? " active" : "");
      button.textContent = chat.title || "New conversation";
      button.title = chat.title || "New conversation";
      button.addEventListener("click", () => openChat(chat.id));
      historyList.appendChild(button);
    });
  }
  function renderMessages() {
    messages.innerHTML = "";
    const chat = currentChat();
    welcome.hidden = !!(chat && chat.messages.length);
    if (!chat) return;
    chat.messages.forEach(message => {
      const row = document.createElement("div");
      row.className = "study-message " + message.role;
      if (message.role === "assistant") {
        const avatar = document.createElement("span"); avatar.className = "study-message-avatar"; avatar.textContent = "AK";
        row.appendChild(avatar);
      }
      const content = document.createElement("div"); content.className = "study-message-content"; content.textContent = message.text;
      row.appendChild(content); messages.appendChild(row);
    });
    document.querySelector(".study-conversation").scrollTop = document.querySelector(".study-conversation").scrollHeight;
  }
  function openChat(id) { activeId = id; renderHistory(); renderMessages(); app.classList.remove("sidebar-open"); }
  function newChat() { activeId = null; renderHistory(); renderMessages(); input.value = ""; input.focus(); app.classList.remove("sidebar-open"); }
  document.getElementById("newChatBtn").addEventListener("click", newChat);
  document.getElementById("mobileNewChat").addEventListener("click", newChat);
  openSidebar.addEventListener("click", () => app.classList.add("sidebar-open"));
  closeSidebar.addEventListener("click", () => app.classList.remove("sidebar-open"));
  backdrop.addEventListener("click", () => app.classList.remove("sidebar-open"));

  document.querySelectorAll(".study-prompt").forEach(button => button.addEventListener("click", () => {
    input.value = button.textContent.trim(); input.focus();
  }));
  form.addEventListener("submit", event => {
    event.preventDefault();
    const question = input.value.trim(); if (!question) return;
    if (!activeId) {
      activeId = String(Date.now());
      chats.push({id:activeId,title:question.length > 38 ? question.slice(0,38) + "…" : question,messages:[]});
    }
    const chat = currentChat();
    chat.messages.push({role:"user",text:question});
    chat.messages.push({role:"assistant",text:"The chat workspace is ready, but the secure AI model service has not been connected yet. Once the backend connection is configured, I’ll answer your question here instead of showing a placeholder."});
    persist(); renderHistory(); renderMessages(); input.value = ""; input.focus();
  });
  renderHistory(); renderMessages();
})();