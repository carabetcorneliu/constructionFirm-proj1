"use client"

// DEBUGGING COMPONENT - Add this to test your recipe generation

import { useState } from "react"
import { getRecipeFromMistral, testRecipeGeneration } from "./ai"

export default function RecipeDebugger() {
  const [ingredients, setIngredients] = useState(["chicken", "rice", "onion"])
  const [recipe, setRecipe] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleGenerateRecipe = async () => {
    setLoading(true)
    setError("")
    setRecipe("")

    try {
      console.log("🚀 Starting recipe generation...")
      const generatedRecipe = await getRecipeFromMistral(ingredients)
      setRecipe(generatedRecipe)
      console.log("✅ Recipe generation completed")
    } catch (err) {
      console.error("❌ Recipe generation failed:", err)
      setError(err instanceof Error ? err.message : "Unknown error")
    } finally {
      setLoading(false)
    }
  }

  const handleTestAPI = async () => {
    setLoading(true)
    setError("")

    try {
      await testRecipeGeneration()
      alert("✅ API test successful! Check console for details.")
    } catch (err) {
      console.error("❌ API test failed:", err)
      setError(err instanceof Error ? err.message : "Test failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Recipe Generator Debug</h2>

      <div className="mb-4">
        <label className="block text-sm font-medium mb-2">Ingredients (comma-separated):</label>
        <input
          type="text"
          value={ingredients.join(", ")}
          onChange={(e) => setIngredients(e.target.value.split(",").map((s) => s.trim()))}
          className="w-full p-2 border rounded"
          placeholder="chicken, rice, onion"
        />
      </div>

      <div className="flex gap-2 mb-4">
        <button
          onClick={handleGenerateRecipe}
          disabled={loading}
          className="px-4 py-2 bg-blue-500 text-white rounded disabled:opacity-50"
        >
          {loading ? "Generating..." : "Generate Recipe"}
        </button>

        <button
          onClick={handleTestAPI}
          disabled={loading}
          className="px-4 py-2 bg-green-500 text-white rounded disabled:opacity-50"
        >
          Test API
        </button>
      </div>

      {error && (
        <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
          <strong>Error:</strong> {error}
        </div>
      )}

      {recipe && (
        <div className="mb-4 p-3 bg-green-100 border border-green-400 rounded">
          <h3 className="font-bold mb-2">Generated Recipe:</h3>
          <div className="whitespace-pre-wrap">{recipe}</div>
        </div>
      )}

      <div className="mt-6 p-3 bg-gray-100 rounded">
        <h3 className="font-bold mb-2">Debug Checklist:</h3>
        <ul className="text-sm space-y-1">
          <li>✅ Check browser console for errors</li>
          <li>✅ Verify API route exists at /api/generate-recipe</li>
          <li>✅ Check environment variable HF_ACCESS_TOKEN</li>
          <li>✅ Test with simple ingredients first</li>
          <li>✅ Check network tab for API call status</li>
        </ul>
      </div>
    </div>
  )
}
