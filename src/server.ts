import app from "./app";
import { connectDB } from "./config/db";
import dotenv from "dotenv";

dotenv.config();

const PORT = process.env.PORT || 4002;

connectDB();

app.listen(PORT, () => {
  console.log("user-service running on " + PORT);
});
