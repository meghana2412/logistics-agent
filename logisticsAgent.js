import express from "express";
import { v4 as uuidv4 } from "uuid";

const logisticsAgentCard = {
  name: "Logistics Agent",
  description: "Handles delivery tracking and control tasks like reroute and expedite",
  protocolVersion: "0.3.0",
  version: "1.0.0",
  url: "http://localhost:4001/",
  skills: [
    { id: "trackDelivery", name: "Track Delivery", description: "Get real-time location and estimated delivery", tags: ["tracking", "delivery"] },
    { id: "rerouteDelivery", name: "Reroute Delivery", description: "Change delivery route", tags: ["control", "delivery"] },
    { id: "expediteDelivery", name: "Expedite Delivery", description: "Speed up delivery", tags: ["control", "delivery"] }
  ]
};

const app = express();
app.use(express.json());

// Serve agent card
app.get("/.well-known/agent-card.json", (req, res) => {
  res.json(logisticsAgentCard);
});

// Handle A2A requests
app.post("/a2a", (req, res) => {
  const { message, contextId } = req.body;
  const userText = message?.parts?.find(p => p.kind === "text")?.text.toLowerCase() || "";
  let responseText = "";

  if (userText.includes("track")) {
    responseText = "📦 Package is at Distribution Center A. Estimated delivery: Tomorrow at 3 PM.";
  } else if (userText.includes("reroute")) {
    responseText = "↪️ Reroute initiated to new address. You will receive confirmation shortly.";
  } else if (userText.includes("expedite")) {
    responseText = "⚡ Expedite request received. Delivery priority increased by 1 day.";
  } else {
    responseText = "❓ Please specify track, reroute, or expedite.";
  }

  res.json({
    kind: "message",
    messageId: uuidv4(),
    role: "agent",
    parts: [{ kind: "text", text: responseText }],
    contextId
  });
});

const PORT = process.env.PORT || 4001;
app.listen(PORT, () => {
  console.log(`🚚 Logistics agent running at http://localhost:${PORT}`);
});

