import express from "express";
import { GoogleGenerativeAI } from "@google/generative-ai";

const router = express.Router();

router.post("/chat", async (req, res) => {
    try {
        const { message } = req.body;

        if (!process.env.GEMINI_API_KEY) {
            return res.status(500).json({ reply: "Missing API key" });
        }

        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

        // Use a safe model that exists
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });


        const result = await model.generateContent(message);

        console.log(" Gemini response:", result.response.text());

        res.json({ reply: result.response.text() });
    } catch (err) {
        console.error(" Gemini error:", err.response?.data || err.message);
        res.status(500).json({ reply: "Server Error: " + (err.message || "Unknown") });
    }
});

export default router;
