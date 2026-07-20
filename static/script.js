const chatBox = document.getElementById("chat-box");
const input = document.getElementById("user-input");
const sendBtn = document.querySelector(".send-btn");

// ------------------------
// Send Message
// ------------------------

async function sendMessage() {

    const message = input.value.trim();

    if (message === "") return;

    addUserMessage(message);

    input.value = "";

    scrollToBottom();

    sendBtn.disabled = true;

    showTyping();

    try {

        const response = await fetch("/chat", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                message: message
            })

        });

        const data = await response.json();

        await new Promise(resolve => setTimeout(resolve, 900));

        removeTyping();

        addBotMessage(data.response);

    }

    catch (error) {

        console.error(error);

        removeTyping();

        addBotMessage("⚠️ Sorry! Something went wrong. Please try again.");

    }

    sendBtn.disabled = false;

    input.focus();

    saveChat();

}

// ------------------------
// User Message
// ------------------------

function addUserMessage(message) {

    chatBox.innerHTML += `

    <div class="message user-message">

        ${message}

        <div class="time">

            ${currentTime()}

        </div>

    </div>

    `;

}

// ------------------------
// Bot Message
// ------------------------

function addBotMessage(message) {

    chatBox.innerHTML += `

    <div class="message bot-message">

        <i class="fa-solid fa-robot me-2"></i>

        ${message}

        <div class="time">

            ${currentTime()}

        </div>

    </div>

    `;

    scrollToBottom();

}

// ------------------------
// Typing
// ------------------------

function showTyping() {

    chatBox.innerHTML += `

    <div class="message bot-message" id="typing">

        <i class="fa-solid fa-robot me-2"></i>

        <div class="typing">

            <span></span>

            <span></span>

            <span></span>

        </div>

    </div>

    `;

    scrollToBottom();

}

function removeTyping() {

    const typing = document.getElementById("typing");

    if (typing) {

        typing.remove();

    }

}

// ------------------------
// Prompt Buttons
// ------------------------

function quickQuestion(question) {

    input.value = question;

    sendMessage();

}

// ------------------------
// Clear Chat
// ------------------------

function clearChat() {

    localStorage.removeItem("chatHistory");

    chatBox.innerHTML = `

    <div class="message bot-message">

        <i class="fa-solid fa-robot me-2"></i>

        <b>Welcome to FinAssist AI!</b>

        <br><br>

        I'm here to help you with your banking questions.

        <br><br>

        Ask me anything about:

        <ul class="welcome-list">

            <li>🏦 Account Opening</li>

            <li>💳 Debit & Credit Cards</li>

            <li>💰 Loans</li>

            <li>📲 UPI</li>

            <li>🌐 Internet Banking</li>

            <li>🔐 Password Reset</li>

        </ul>

    </div>

    `;

}

// ------------------------
// Helpers
// ------------------------

function scrollToBottom() {

    chatBox.scrollTop = chatBox.scrollHeight;

}

function currentTime() {

    return new Date().toLocaleTimeString([], {

        hour: "2-digit",

        minute: "2-digit"

    });

}

// ------------------------
// Save Chat
// ------------------------

function saveChat() {

    localStorage.setItem(

        "chatHistory",

        chatBox.innerHTML

    );

}

const saved = localStorage.getItem("chatHistory");

if (saved) {

    chatBox.innerHTML = saved;

}

// ------------------------
// Enter Key
// ------------------------

input.addEventListener("keypress", function (e) {

    if (e.key === "Enter") {

        e.preventDefault();

        sendMessage();

    }

});

input.focus();