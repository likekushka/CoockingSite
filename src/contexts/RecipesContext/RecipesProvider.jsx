import { useState } from "react";
import RecipesContext from "@/contexts/RecipesContext/RecipesContext.js";

export default function RecipesProvider({ children }) {
  const [randomMeals, setRandomMeals] = useState([]);
  const [popularMeals, setPopularMeals] = useState([]);

  return (
    <RecipesContext.Provider
      value={{ randomMeals, setRandomMeals, popularMeals, setPopularMeals }}
    >
      {children}
    </RecipesContext.Provider>
  );
}
