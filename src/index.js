import dns from "node:dns";
import dotenv from "dotenv";
import connectDB from "./db/index.js";

// Workaround for Windows DNS resolution
dns.setServers(["8.8.8.8", "1.1.1.1"]);

dotenv.config();

connectDB();