import { Router } from "express";

const router = Router();

router.get("/status", (req, res) => {
  res.json({ message: "user-service is up and running" });
});

export default router;
