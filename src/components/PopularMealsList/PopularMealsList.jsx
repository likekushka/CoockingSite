import { useContext, useEffect, useState } from "react";
import RecipesContext from "@/contexts/RecipesContext/RecipesContext.js";
import { getPopularMeals } from "@/api.js";
import RecipeList from "@/components/RecipeList/RecipeList.jsx";
import styles from "./popularmeals.module.css";

export default function PopularMealsList() {
  const { popularMeals, setPopularMeals } = useContext(RecipesContext);
  const [isLoading, setIsLoading] = useState(false);

  const mealsToShow = popularMeals.slice(0, 4);

  useEffect(() => {
    if (popularMeals.length === 0) {
      const loadMeals = async () => {
        setIsLoading(true);

        const newMeals = await getPopularMeals();
        setPopularMeals(newMeals);

        setIsLoading(false);
      };

      loadMeals();
    }
  }, []);

  return (
    <section>
      <div className={`container ${styles["popular-meals__container"]}`}>
        <h2>Популярное</h2>
        {isLoading && <p>Loading...</p>}
        {!isLoading && (
          <div className={styles["meals-list"]}>
            <RecipeList meals={mealsToShow} />
          </div>
        )}
      </div>
    </section>
  );
}
