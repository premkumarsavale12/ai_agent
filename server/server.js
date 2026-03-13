require("dotenv").config();
const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/chat", async (req, res) => {
  const message = req.body.message;
  const apiKey = process.env.OPENAI_API_KEY;

  console.log("Debug: API Key present:", !!apiKey);
  if (apiKey) {
    console.log("Debug: API Key starts with:", apiKey.substring(0, 7));
  }

  if (!apiKey || apiKey === "your_openai_api_key_here" || apiKey.includes("PASTE_YOUR_KEY")) {
    console.error("❌ OpenAI API key is missing or invalid in .env file.");
    return res.status(500).json({ error: "API Key missing. Please add your real key to the .env file." });
  }

  if (apiKey.startsWith("https")) {
    console.error("❌ You have an API URL in your .env file instead of an API Key.");
    return res.status(500).json({ error: "Invalid API Key format (it looks like a URL)." });
  }

  try {
    const response = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      {
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: message }]
      },
      {
        headers: {
          Authorization: `Bearer ${apiKey}`
        }
      }
    );

    res.json({
      reply: response.data.choices[0].message.content
    });

  } catch (error) {
    console.error("OpenAI API Error:", error.response ? error.response.data : error.message);
    res.status(500).json({ error: "AI communication error" });
  }
});

app.listen(4000, () => {
  console.log("Server running on port 4000");
});