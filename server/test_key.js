require("dotenv").config();
const axios = require("axios");

async function test() {
  console.log("Testing API Key starting with:", process.env.OPENAI_API_KEY.substring(0, 10));
  try {
    const response = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      {
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: "hi" }]
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`
        }
      }
    );
    console.log("Success:", response.data.choices[0].message.content);
  } catch (error) {
    console.log("Error:", error.response ? error.response.data : error.message);
  }
}

test();
