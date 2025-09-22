// FIXED VERSION - CLIENT SIDE (ai.tsx)
// This should only handle the API call to your backend

export async function getRecipeFromMistral(ingredientsArray: string[]): Promise<string> {
  console.log("🔄 Calling recipe generation with ingredients:", ingredientsArray)

  if (!ingredientsArray.length) {
    throw new Error("No ingredients provided")
  }

  try {
    // Call your API route instead of directly calling HuggingFace
    const response = await fetch("/api/generate-recipe", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ingredients: ingredientsArray,
      }),
    })

    console.log("📡 API Response status:", response.status)

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      throw new Error(errorData.error || `HTTP error! status: ${response.status}`)
    }

    const data = await response.json()
    console.log("✅ Recipe generated successfully")

    if (!data.recipe) {
      throw new Error("No recipe content received")
    }

    return data.recipe
  } catch (error) {
    console.error("❌ Error in getRecipeFromMistral:", error)
    throw new Error(`Failed to generate recipe: ${error instanceof Error ? error.message : "Unknown error"}`)
  }
}

// Optional: Add a test function to debug
export async function testRecipeGeneration() {
  try {
    const testIngredients = ["chicken", "rice", "onion"]
    console.log("🧪 Testing recipe generation...")
    const recipe = await getRecipeFromMistral(testIngredients)
    console.log("✅ Test successful:", recipe.substring(0, 100) + "...")
    return recipe
  } catch (error) {
    console.error("❌ Test failed:", error)
    throw error
  }
}
