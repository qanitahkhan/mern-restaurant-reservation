import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import app from "./app.js";
import { dbConnection } from "./database/dbConnection.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, ".env") });

// 🔍 check what Node sees
console.log("DEBUG → MONGO_URI =", process.env.MONGO_URI);

dbConnection();

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 SERVER HAS STARTED AT PORT ${PORT}`));
