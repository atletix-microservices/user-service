import express from "express";
import cors from "cors";
import routes from "./routes/auth.routes";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("user-service is running");
});

app.use("/api/user-service", routes);

export default app;
