// NEW FILE: API ROUTE (pages/api/generate-recipe.ts or app/api/generate-recipe/route.ts)
// This is where the actual HuggingFace API call should happen

import { HfInference } from "@huggingface/inference"
import type { NextApiRequest, NextApiResponse } from "next"

const SYSTEM_PROMPT = `You are an assistant that receives a list of ingredients that a user has and suggests a recipe they
could make with some or all of those ingredients. You don't need to use every ingredient they mention in your recipe.
The recipe can include additional ingredients they didn't mention, but try not to include too many extra ingredients.
Format your response in markdown to make it easier to render to a web page, separate the recipe name for visibility and styling.`

// Initialize HuggingFace client
let hf: HfInference

try {
  const apiKey = process.env.HF_ACCESS_TOKEN // Server-side env var
  if (!apiKey) {
    console.error("❌ HF_ACCESS_TOKEN not found in environment variables")
    throw new Error("Hugging Face API key is not configured")
  }
  hf = new HfInference(apiKey)
  console.log("✅ HuggingFace client initialized successfully")
} catch (error) {
  console.error("❌ Failed to initialize HuggingFace:", error)
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  // Only allow POST requests
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" })
  }

  try {
    const { ingredients } = req.body

    console.log("📝 Received ingredients:", ingredients)

    if (!ingredients || !Array.isArray(ingredients) || ingredients.length === 0) {
      return res.status(400).json({ error: "No ingredients provided" })
    }

    if (!hf) {
      throw new Error("HuggingFace client not initialized")
    }

    const ingredientsString = ingredients.join(", ")
    console.log("🔄 Generating recipe for:", ingredientsString)

    // Try multiple models in case one fails
    const models = ["microsoft/DialoGPT-medium", "google/flan-t5-base", "mistralai/Mistral-7B-Instruct-v0.2"]

    let response
    let lastError

    for (const model of models) {
      try {
        console.log(`🤖 Trying model: ${model}`)

        response = await hf.textGeneration({
          model,
          inputs: `${SYSTEM_PROMPT}\n\nI have these ingredients: ${ingredientsString}. Please give me a recipe you'd recommend I make!`,
          parameters: {
            max_new_tokens: 512,
            temperature: 0.7,
            top_p: 0.9,
            return_full_text: false,
            do_sample: true,
          },
        })

        if (response?.generated_text) {
          console.log("✅ Recipe generated successfully with model:", model)
          break
        }
      } catch (error) {
        console.log(`❌ Model ${model} failed:`, error)
        lastError = error
        continue
      }
    }

    if (!response?.generated_text) {
      throw lastError || new Error("All models failed to generate recipe")
    }

    const recipe = response.generated_text.trim()

    if (!recipe) {
      throw new Error("Generated recipe is empty")
    }

    console.log("📤 Sending recipe response")
    return res.status(200).json({ recipe })
  } catch (error) {
    console.error("❌ Error in generate-recipe API:", error)

    return res.status(500).json({
      error: error instanceof Error ? error.message : "Failed to generate recipe",
      details: process.env.NODE_ENV === "development" ? error : undefined,
    })
  }
}
