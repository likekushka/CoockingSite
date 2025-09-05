import { useParams } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { getMealByID } from "@/api.js";

import styles from "./recipepage.module.css";
import RecipesContext from "@/contexts/RecipesContext/RecipesContext.js";
import PopularMealsList from "@/components/PopularMealsList/PopularMealsList.jsx";
import Chips from "@/components/Chips/Chips.jsx";
import AREAS from "@/constants/Areas.js";
import CATEGORIES from "@/constants/Categories.js";

export default function RecipePage() {
  const { id } = useParams();
  const [isLoading, setIsLoading] = useState(true);
  const [meal, setMeal] = useState({});
  const { randomMeals } = useContext(RecipesContext);

  useEffect(() => {
    if (randomMeals) {
      const meal = randomMeals.find((meal) => meal.id === id);

      if (meal) {
        setMeal(meal);
        setIsLoading(false);
        return;
      }
    }

    const loadMeal = async () => {
      const meal = await getMealByID(id);
      setMeal(meal);

      setIsLoading(false);
    };

    loadMeal();
  }, [id]);

  return (
    <>
      <section className={styles["meal"]}>
        <div className={"container"}>
          {isLoading && <p>Loading...</p>}
          {!isLoading && (
            <>
              <div className={styles["recipe"]}>
                <h1 className={styles["meal-header"]}>{meal.title}</h1>
                <img
                  src={meal.img}
                  alt={meal.title}
                  className={styles["meal-img"]}
                />
                <div className={styles["meal-info"]}>
                  <Chips value={meal.area} text={AREAS[meal.area]} />
                  <Chips
                    value={meal.category}
                    text={CATEGORIES[meal.category]}
                  />
                </div>
                <div className={styles["meal-ingredients"]}>
                  <h3>Ингредиенты</h3>
                  <ul>
                    {meal.ingredients.map(
                      (ingredient, i) =>
                        ingredient && (
                          <li key={i}>
                            <div className={styles["ingredient"]}>
                              <span>
                                {ingredient[0].toLocaleUpperCase() +
                                  ingredient.slice(1)}
                              </span>
                              <span className={styles["measure"]}>
                                {meal.measures[i]}
                              </span>
                            </div>
                          </li>
                        ),
                    )}
                  </ul>
                </div>
                <p className={styles["meal-recipe"]}>{meal.recipe}</p>
              </div>
            </>
          )}
        </div>
      </section>
      <PopularMealsList />
    </>
  );
}
