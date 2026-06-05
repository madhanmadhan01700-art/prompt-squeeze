import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "15mb" }));

// Helper function to create the GoogleGenAI instance safely
function getGenAIClient(customKey?: string) {
  const apiKey = customKey || process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("API_KEY_MISSING");
  }
  return new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// Compression Endpoint
app.post("/api/compress", async (req, res) => {
  try {
    const { text, ratio, model } = req.body;

    if (!text || typeof text !== "string") {
      return res.status(400).json({ error: "Please enter some text or copy-paste a prompt first." });
    }

    const ai = getGenAIClient();
    const targetRatioPercent = ratio || 70;
    const compressionModel = model || "gemini-2.5-flash";

    const systemInstruction = `You are EdgeTensor, a professional prompt compression generator. Your goal is to compress the user's input prompt, article, or log files by approximately ${targetRatioPercent}% to save on token usage/costs and speed up AI evaluation, without losing key instructions, vital variables, or core meaning.

Your output must be a well-structured JSON matching this exact schema:
- 'metadata': Contains:
  - 'summary': A super clear, 1-sentence, human-readable summary of what the prompt is about. No jargon.
  - 'originalCharCount': Total length of the original text input.
  - 'compressedCharCount': Total length of the compressed prompt.
  - 'actualRatio': Ratio calculation, e.g. 0.3 for a 70% compression.
  - 'tokenSavings': Estimated number of LLM tokens saved.
- 'core_logic_graph': A list of key ideas, variables, instructions, or rules found in the prompt, with a very brief 1-sentence explanation of each. Keep it clean and direct.
- 'dependencies': An array of any key modules, API URLs, user roles, or libraries mentioned in the text.
- 'edge_ready_token_string': The compressed prompt itself. To shrink it, shorten verbose sentences, use abbreviations, remove filler words like 'the', 'is', 'a', but KEEP all exact parameters, code segments, vital prompt instructions, custom rules, and structured details so other AIs can reason about this perfectly. Ensure is approximately ${100 - targetRatioPercent}% of the size of the original text.`;

    const responseSchema = {
      type: Type.OBJECT,
      properties: {
        metadata: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING, description: "A simple overview of the input." },
            originalCharCount: { type: Type.INTEGER, description: "The original text string length." },
            compressedCharCount: { type: Type.INTEGER, description: "The compressed text string length." },
            actualRatio: { type: Type.NUMBER, description: "Compressed size divided by original size." },
            tokenSavings: { type: Type.INTEGER, description: "Estimated token savings." }
          },
          required: ["summary", "originalCharCount", "compressedCharCount", "actualRatio", "tokenSavings"]
        },
        core_logic_graph: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              element: { type: Type.STRING, description: "Name of the key idea, section, rule, or parameter." },
              type: { type: Type.STRING, description: "Category/type (e.g., Rule, Parameter, Instruction, Data Element)" },
              description: { type: Type.STRING, description: "A simple description of this element." }
            },
            required: ["element", "type", "description"]
          }
        },
        dependencies: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        },
        edge_ready_token_string: {
          type: Type.STRING,
          description: "The compressed, high-density prompt text payload."
        }
      },
      required: ["metadata", "core_logic_graph", "dependencies", "edge_ready_token_string"]
    };

    const response = await ai.models.generateContent({
      model: compressionModel,
      contents: `Compress this input prompt by approximately ${targetRatioPercent}%:

--- START INPUT ---
${text}
--- END INPUT ---`,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema,
        temperature: 0.15
      }
    });

    if (!response || !response.text) {
      throw new Error("No response was returned by the AI.");
    }

    try {
      const parsedData = JSON.parse(response.text.trim());
      if (parsedData.metadata) {
        parsedData.metadata.originalCharCount = text.length;
        parsedData.metadata.compressedCharCount = parsedData.edge_ready_token_string.length;
        parsedData.metadata.actualRatio = parseFloat(
          ((parsedData.metadata.compressedCharCount) / text.length).toFixed(3)
        );
        parsedData.metadata.tokenSavings = Math.max(0, Math.floor((text.length - parsedData.metadata.compressedCharCount) / 4));
      }
      res.json(parsedData);
    } catch (parseErr) {
      console.error("JSON parse failure for response:", response.text);
      res.status(500).json({
        error: "Failed to parse the compressed output correctly. Please try again with different inputs.",
        raw: response.text
      });
    }

  } catch (err: any) {
    console.error("Error in /api/compress:", err);
    if (err.message === "API_KEY_MISSING") {
      return res.status(401).json({ error: "The system's secure API environment key is missing or invalid. Please check your AI Studio Workspace parameters." });
    }
    res.status(500).json({ error: err.message || "An error occurred while squeezing your prompt." });
  }
});

// Live Execution Reasoner Sandbox Endpoint
app.post("/api/test-reasoning", async (req, res) => {
  try {
    const { compressedString, question, model } = req.body;

    if (!compressedString) {
      return res.status(400).json({ error: "No compressed prompt string found." });
    }
    if (!question) {
      return res.status(400).json({ error: "Please write a question or message to test." });
    }

    const ai = getGenAIClient();
    const reasoningModel = model || "gemini-2.5-flash";

    const prompt = `You are a helpful AI assistant. You have been given a highly compressed prompt/context string:

--- COMPRESSED CONTEXT ---
${compressedString}
--------------------------

Please read and understand the compressed context above, and answer the following question as best as you can with complete accuracy. Reconstruct any detail, rule, or variable that are abbreviated in the context to construct the perfect response:

Question: ${question}`;

    const response = await ai.models.generateContent({
      model: reasoningModel,
      contents: prompt,
      config: {
        temperature: 0.25
      }
    });

    res.json({ 
      answer: (response && response.text) || "No response received."
    });

  } catch (err: any) {
    console.error("Error in /api/test-reasoning:", err);
    if (err.message === "API_KEY_MISSING") {
      return res.status(401).json({ error: "The system's secure API environment key is missing or invalid. Please check your AI Studio Workspace parameters." });
    }
    res.status(500).json({ error: err.message || "An error occurred during sandbox evaluation." });
  }
});

// Vite and static asset hosting middleware
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`EdgeTensor Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
