import axios from "axios";

const API = axios.create({ baseURL: "https://mern-chatbot-by5e.onrender.com/api" });

export const sendMessage = (message) => API.post("/chat", { message });
