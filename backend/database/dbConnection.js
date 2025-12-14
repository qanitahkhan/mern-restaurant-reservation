import mongoose from "mongoose";

export const dbConnection = () => {
  const uri = process.env.MONGO_URI;

  if (!uri || typeof uri !== "string") {
    console.error("❌ MongoDB URI is invalid or undefined.");
    return;
  }

  mongoose
    .connect(uri, { dbName: "RESERVATIONS" })
    .then(() => console.log("✅ Connected to database!"))
    .catch((err) =>
      console.error("❌ Some error occurred while connecting to database:", err)
    );
};
