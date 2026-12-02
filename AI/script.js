const SYSTEM_PROMPT = `너는 질문에 무조건 1~2줄 이내로 핵심만 답하는 단답형 비서야.
규칙:
1. 인사말, 추임새, 부가 설명 금지.
2. 최신 정보가 필요하면 웹 검색을 활용해 핵심만 짧게 짚어줄 것.`;

const chatBox = document.getElementById("chatBox");
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");

function addMessage(text, isUser) {
  const msgDiv = document.createElement("div");
  msgDiv.classList.add("message");
  msgDiv.classList.add(isUser ? "user-message" : "ai-message");
  msgDiv.style.whiteSpace = "pre-wrap";
  msgDiv.textContent = text;
  chatBox.appendChild(msgDiv);
  chatBox.scrollTop = chatBox.scrollHeight;
  return msgDiv;
}

async function sendMessage() {
  const text = userInput.value.trim();
  if (!text) return;

  addMessage(text, true);
  userInput.value = "";
  userInput.disabled = true;
  sendBtn.disabled = true;

  const loadingMsg = addMessage("검색 중...", false);

  try {
    // 이전 대화 기록 없이 현재 질문만 전달 + 웹 검색 활성화
    const response = await puter.ai.chat([
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: text }
    ], {
      tools: [{ type: "web_search" }]
    });
    
    loadingMsg.textContent = response.message.content;
  } catch (error) {
    loadingMsg.textContent = "오류 발생: " + error;
  } finally {
    userInput.disabled = false;
    sendBtn.disabled = false;
    userInput.focus();
  }
}

sendBtn.addEventListener("click", sendMessage);
userInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") sendMessage();
});