(() => {
  const app=document.querySelector(".study-app");
  const form=document.getElementById("chatForm");
  const input=document.getElementById("questionInput");
  const messages=document.getElementById("chatMessages");
  const welcome=document.getElementById("studyWelcome");
  const historyList=document.getElementById("chatHistoryList");
  const status=document.getElementById("voiceStatus");
  const storageKey="aktuStudyConversationsV1";
  const settingsKey="aktuStudyPreferencesV1";
  const $=id=>document.getElementById(id);
  let chats=[],activeId=null,recognition=null,listening=false;
  let prefs={theme:"light",voiceMode:false,speakReplies:false,speechRate:1};
  try{chats=JSON.parse(localStorage.getItem(storageKey)||"[]");if(!Array.isArray(chats))chats=[];}catch(_){}
  try{prefs={...prefs,...JSON.parse(localStorage.getItem(settingsKey)||"{}")};}catch(_){}
  const currentChat=()=>chats.find(chat=>chat.id===activeId);
  function persist(){try{localStorage.setItem(storageKey,JSON.stringify(chats));}catch(_){}}
  function savePrefs(){try{localStorage.setItem(settingsKey,JSON.stringify(prefs));}catch(_){}}
  function applyTheme(){const dark=prefs.theme==="dark"||(prefs.theme==="system"&&window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches);document.body.classList.toggle("dark-mode",dark);}
  function renderHistory(){historyList.innerHTML="";if(!chats.length){historyList.innerHTML='<p class="study-empty-history">Your conversations will appear here.</p>';return;}chats.slice().reverse().forEach(chat=>{const b=document.createElement("button");b.type="button";b.className="study-history-item"+(chat.id===activeId?" active":"");b.textContent=chat.title||"New conversation";b.title=b.textContent;b.addEventListener("click",()=>openChat(chat.id));historyList.appendChild(b);});}
  function speak(text){if(!("speechSynthesis"in window))return;window.speechSynthesis.cancel();const utterance=new SpeechSynthesisUtterance(text);utterance.rate=Number(prefs.speechRate)||1;window.speechSynthesis.speak(utterance);}
  function renderMessages(){messages.innerHTML="";const chat=currentChat();welcome.hidden=!!(chat&&chat.messages.length);if(!chat)return;chat.messages.forEach(message=>{const row=document.createElement("div");row.className="study-message "+message.role;if(message.role==="assistant"){const avatar=document.createElement("span");avatar.className="study-message-avatar";avatar.textContent="AK";row.appendChild(avatar);}const content=document.createElement("div");content.className="study-message-content";content.textContent=message.text;row.appendChild(content);messages.appendChild(row);});const pane=document.querySelector(".study-conversation");pane.scrollTop=pane.scrollHeight;}
  function openChat(id){activeId=id;renderHistory();renderMessages();app.classList.remove("sidebar-open");}
  function newChat(){stopListening();activeId=null;renderHistory();renderMessages();input.value="";input.focus();app.classList.remove("sidebar-open");}
  function closeSettings(){ $("studySettingsPanel").hidden=true;$("studySettingsBackdrop").hidden=true; }
  function openSettings(){syncSettingsUI();$("studySettingsPanel").hidden=false;$("studySettingsBackdrop").hidden=false;app.classList.remove("sidebar-open");}
  function syncSettingsUI(){$("studyTheme").value=prefs.theme;$("voiceModeToggle").checked=!!prefs.voiceMode;$("speakRepliesToggle").checked=!!prefs.speakReplies;$("speechRate").value=String(prefs.speechRate||1);}
  $("newChatBtn").addEventListener("click",newChat);
  $("openStudySidebar").addEventListener("click",()=>app.classList.add("sidebar-open"));
  $("closeStudySidebar").addEventListener("click",()=>app.classList.remove("sidebar-open"));
  $("studySidebarBackdrop").addEventListener("click",()=>app.classList.remove("sidebar-open"));
  $("openStudySettings").addEventListener("click",openSettings);
  $("headerOpenStudySettings").addEventListener("click",openSettings);
  $("closeStudySettings").addEventListener("click",closeSettings);
  $("doneStudySettings").addEventListener("click",closeSettings);
  $("studySettingsBackdrop").addEventListener("click",closeSettings);
  $("studyTheme").addEventListener("change",e=>{prefs.theme=e.target.value;savePrefs();applyTheme();});
  $("voiceModeToggle").addEventListener("change",e=>{prefs.voiceMode=e.target.checked;savePrefs();status.textContent=prefs.voiceMode?"Voice mode preference enabled. Tap the microphone to speak; automatic AI replies need backend integration.":"Voice mode preference disabled.";});
  $("speakRepliesToggle").addEventListener("change",e=>{prefs.speakReplies=e.target.checked;savePrefs();});
  $("speechRate").addEventListener("change",e=>{prefs.speechRate=Number(e.target.value);savePrefs();});
  $("clearStudyChats").addEventListener("click",()=>{if(!window.confirm("Clear all saved conversations from this browser?"))return;chats=[];activeId=null;persist();renderHistory();renderMessages();closeSettings();});
  document.querySelectorAll(".study-prompt").forEach(button=>button.addEventListener("click",()=>{input.value=button.textContent.trim();input.focus();}));
  function stopListening(){if(recognition){try{recognition.stop();}catch(_){}}listening=false;$("micBtn").classList.remove("listening");$("micBtn").setAttribute("aria-label","Start voice input");}
  function startListening(){const SpeechRecognition=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SpeechRecognition){status.textContent="Speech recognition is not supported in this browser. Try an updated Chrome browser.";return;}if(listening){stopListening();status.textContent="Voice input stopped.";return;}recognition=new SpeechRecognition();recognition.lang="en-IN";recognition.interimResults=true;recognition.continuous=false;recognition.onstart=()=>{listening=true;$("micBtn").classList.add("listening");$("micBtn").setAttribute("aria-label","Stop voice input");status.textContent="Listening… speak your question now.";};recognition.onresult=e=>{let finalText="",interim="";for(let i=e.resultIndex;i<e.results.length;i++){if(e.results[i].isFinal)finalText+=e.results[i][0].transcript;else interim+=e.results[i][0].transcript;}if(finalText)input.value=(input.value+" "+finalText).trim();else if(interim)status.textContent="Hearing: "+interim;};recognition.onerror=e=>{status.textContent=e.error==="not-allowed"?"Microphone permission was denied. Allow microphone access in browser settings.":"Voice input issue: "+e.error;stopListening();};recognition.onend=()=>{listening=false;$("micBtn").classList.remove("listening");$("micBtn").setAttribute("aria-label","Start voice input");if(input.value.trim())status.textContent="Voice text added. Press Send to submit it.";};try{recognition.start();}catch(_){status.textContent="Could not start microphone. Please try again.";stopListening();}}
  $("micBtn").addEventListener("click",startListening);
  form.addEventListener("submit",event=>{event.preventDefault();const question=input.value.trim();if(!question)return;stopListening();if(!activeId){activeId=String(Date.now());chats.push({id:activeId,title:question.length>38?question.slice(0,38)+"…":question,messages:[]});}const chat=currentChat();chat.messages.push({role:"user",text:question});chat.messages.push({role:"assistant",text:"Your message has been received in the chat interface. The secure AI model service is not connected yet, so I cannot generate a real answer or hold a live AI conversation at this stage."});persist();renderHistory();renderMessages();input.value="";status.textContent="Message added. Connect the secure AI backend to receive answers.";});
  // Remove only the optional Netlify attribution badge if the hosting layer injects it into the page DOM.
  function removeNetlifyBadge(root=document){root.querySelectorAll("a,button,div,span").forEach(el=>{if(el.children.length>2)return;const label=(el.innerText||el.textContent||"").replace(/\\s+/g," ").trim();const href=el.getAttribute&&el.getAttribute("href");if(/^Powered by Netlify$/i.test(label)&&(!href||/netlify/i.test(href))){el.remove();}});}
  removeNetlifyBadge();
  if("MutationObserver"in window){const badgeObserver=new MutationObserver(records=>records.forEach(record=>record.addedNodes.forEach(node=>{if(node.nodeType===1){removeNetlifyBadge(node);if(node.matches&&node.matches("a,button,div,span"))removeNetlifyBadge(node.parentElement||document);}})));badgeObserver.observe(document.documentElement,{childList:true,subtree:true});}
  applyTheme();renderHistory();renderMessages();
})();