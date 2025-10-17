// widget.js — Vidhu's Chatbot Widget
(function () {
    if (window.__VIDHI_CHAT_WIDGET__) return;
    window.__VIDHI_CHAT_WIDGET__ = true;

    const iframe = document.createElement("iframe");
    iframe.src = "https://mern-chatbot-x9ut.vercel.app/"; // 👈 your chatbot frontend URL
    Object.assign(iframe.style, {
        position: "fixed",
        bottom: "80px",
        right: "20px",
        width: "360px",
        height: "520px",
        border: "none",
        borderRadius: "12px",
        boxShadow: "0 6px 20px rgba(0,0,0,0.2)",
        display: "none",
        zIndex: 999999,
    });
    document.body.appendChild(iframe);

    const btn = document.createElement("button");
    btn.textContent = "Chat";
    Object.assign(btn.style, {
        position: "fixed",
        bottom: "20px",
        right: "20px",
        zIndex: 999999,
        padding: "12px 16px",
        borderRadius: "999px",
        border: "none",
        cursor: "pointer",
        boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
        background: "#007bff",
        color: "#fff",
        fontSize: "16px",
    });
    btn.onclick = () => {
        iframe.style.display = iframe.style.display === "none" ? "block" : "none";
    };
    document.body.appendChild(btn);
})();
