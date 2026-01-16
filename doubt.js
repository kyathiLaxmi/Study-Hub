function goHome() {
    window.location.href = "home.html"; // change if your home page name is different
}

function openAI(type) {
    if (type === "chatgpt") {
        window.open("https://chat.openai.com", "_blank");
    } 
    else if (type === "copilot") {
        window.open("https://copilot.microsoft.com", "_blank");
    } 
    else if (type === "gemini") {
        window.open("https://gemini.google.com", "_blank");
    }
}
