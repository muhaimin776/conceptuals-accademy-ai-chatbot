// ==============================
// Conceptuals Academy AI Chatbot
// ==============================

const API_URL = "https://script.google.com/macros/s/AKfycbw5AUcAh8zdmu64UXl7uTm3bqwaE5Uc_9mcIuuPbp1aEmr3e6jHCOWUNqz09e-cs1e0FA/exec";

const chatMessages = document.getElementById("chatMessages");
const userInput = document.getElementById("userInput");

function addMessage(message, sender) {

    const div = document.createElement("div");

    div.className = sender === "user"
        ? "user-message"
        : "bot-message";

    div.innerHTML = message;

    chatMessages.appendChild(div);

    chatMessages.scrollTop = chatMessages.scrollHeight;
}

async function sendMessage() {

    const message = userInput.value.trim();

    if (message === "") return;

    // Show user's message
    addMessage(message, "user");

    // Clear input
    userInput.value = "";

    // Temporary bot message
    addMessage("Thinking...", "bot");

    try {

        const response = await fetch(
            API_URL +
            "?action=chat&question=" +
            encodeURIComponent(message)
        );

        const data = await response.json();

        const botMessages =
            document.querySelectorAll(".bot-message");

        botMessages[botMessages.length - 1].innerHTML =
            data.answer;

    } catch (error) {

        const botMessages =
            document.querySelectorAll(".bot-message");

        botMessages[botMessages.length - 1].innerHTML =
            "❌ Unable to connect to Conceptuals AI.";

        console.error(error);

    }

}

// Send on Enter key
userInput.addEventListener("keypress", function(event) {

    if (event.key === "Enter") {

        sendMessage();

    }

});