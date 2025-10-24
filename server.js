import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import records from "./routes/record.js";

// Load environment variables from config.env
dotenv.config({ path: "./config.env" });

const PORT = process.env.PORT || 5050;
const app = express();

app.use(cors());
app.use(express.json());
app.use("/records", records);

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
