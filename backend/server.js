const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const { GoogleGenerativeAI } = require("@google/generative-ai");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY
);

const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash"
});

app.post("/generate", async (req, res) => {

    console.log(req.body);
    
  try {
    const { text, mode } = req.body;

    let prompt = "";

    switch (mode) {
      case "ELI5":
        prompt = `Explain this like I am 5 years old:
        ${text}`;
        break;

      case "Rewrite":
        prompt = `Rewrite professionally:
        ${text}`;
        break;

      case "Summarize":
        prompt = `Summarize:
        ${text}`;
        break;

      default:
        prompt = text;
    }

    const result =
      await model.generateContent(prompt);

    const response =
      result.response.text();

    res.json({ response });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      error: "Something went wrong"
    });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});