import express from "express";
import { PlaywrightAgent } from "./ui/playwrightAgent";

const app = express();
app.use(express.json());

const uiAgent = new PlaywrightAgent();

/**
 * Request format:
 * {
 *   type: "ui",
 *   route: "https://example.com",
 *   steps: [...]
 * }
 */
app.post("/execute", async (req, res) => {
  const { type, route, steps } = req.body;

  try {
    if (type === "ui") {
      const result = await uiAgent.perform(route, steps);
      return res.json(result);
    }

    return res.status(400).json({
      status: "failed",
      error: "Unsupported agent type"
    });

  } catch (error) {
    return res.status(500).json({
      status: "failed",
      error: String(error)
    });
  }
});

app.listen(3000, () => {
  console.log("🚀 Agent server running on http://localhost:3000");
});