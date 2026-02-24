const API_URL = "http://localhost:8080/chat";

// Send Message
function sendMessage() {

    const sender = document.getElementById("sender").value;
    const content = document.getElementById("content").value;

    if (sender === "" || content === "") {
        alert("Please enter name and message");
        return;
    }

    fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            sender: sender,
            content: content
        })
    })
    .then(response => response.json())
    .then(data => {
        document.getElementById("content").value = "";
        loadMessages();
    })
    .catch(error => console.error("Error:", error));
}


// Load All Messages
function loadMessages() {

    fetch(API_URL)
    .then(response => response.json())
    .then(messages => {

        const chatBox = document.getElementById("chatBox");
        chatBox.innerHTML = "";

        messages.forEach(msg => {

            const div = document.createElement("div");
            div.className = "message";
            div.innerHTML = "<b>" + msg.sender + ":</b> " + msg.content;

            chatBox.appendChild(div);
        });
    })
    .catch(error => console.error("Error:", error));
}


// Auto refresh every 3 seconds
setInterval(loadMessages, 3000);

// Load messages on page start
loadMessages();