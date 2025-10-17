import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import chatRoutes from "./routes/chatRoutes.js";

dotenv.config();
console.log(process.env.GEMINI_API_KEY);

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api", chatRoutes);

app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
});
