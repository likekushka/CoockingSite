import RecipeList from "@/components/RecipeList/RecipeList.jsx";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { searchMeals } from "@/api.js";

export default function SearchPage() {
  const { searchText } = useParams();
  const [meals, setMeals] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadMeals = async () => {
      setIsLoading(true);

      const meals = await searchMeals(searchText);
      setMeals(meals);

      setIsLoading(false);
    };

    loadMeals();
  }, [searchText]);

  return (
    <div className="container">
      {isLoading && <h1>Loading...</h1>}
      {!isLoading && meals.length > 0 && <RecipeList meals={meals} />}
      {!isLoading && meals.length === 0 && <h1>Ничего не найдено</h1>}
    </div>
  );
}
