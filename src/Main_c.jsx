import React from "react"
import IngredientsList from "./components/IngredientsList"
import ClaudeRecipe from "./components/ClaudeRecipe"
import { getRecipeFromChefClaude } from "./ai"

export default function Main() {
 const [ingredients, setIngredients] = React.useState([])
 const [recipe, setRecipe] = React.useState("")

 async function getRecipe() {
  console.log("Get recipe button clicked")

  try {
   const recipeMarkdown = await getRecipeFromChefClaude(ingredients)
   console.log("Recipe result:", recipeMarkdown)
   setRecipe(recipeMarkdown)
  } catch (error) {
   console.error("Claude API error:", error)
   setRecipe("Sorry, something went wrong getting the recipe.")
  }
 }

 function addIngredient(formData) {
  const newIngredient = formData.get("ingredient")
  setIngredients(prevIngredients => [...prevIngredients, newIngredient])
 }

 return (
  <main>
   <form action={addIngredient} className="add-ingredient-form">
    <input
     type="text"
     placeholder="e.g. oregano"
     aria-label="Add ingredient"
     name="ingredient"
    />
    <button>Add ingredient</button>
   </form>

   {ingredients.length > 0 &&
    <IngredientsList
     ingredients={ingredients}
     getRecipe={getRecipe}
    />
   }

   {recipe && <ClaudeRecipe recipe={recipe} />}
  </main>
 )
}