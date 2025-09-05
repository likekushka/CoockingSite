import { useContext, useEffect, useMemo, useRef, useState } from "react";
import RecipesContext from "@/contexts/RecipesContext/RecipesContext.js";
import MEALS_PER_PAGE from "@/constants/Meals.js";
import { mealsLoader } from "@/api.js";
import RecipeList from "@/components/RecipeList/RecipeList.jsx";
import styles from "./randommeals.module.css";
import CATEGORIES from "@/constants/Categories.js";
import ChipsList from "@/components/ChipsList/ChipsList.jsx";

export default function RandomMealsList() {
  const { randomMeals, setRandomMeals } = useContext(RecipesContext);

  const [isLoading, setIsLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [inputText, setInputText] = useState("");
  const [filters, setFilters] = useState({
    categories: [...Object.keys(CATEGORIES)],
  });

  const inputRef = useRef(null);
  const recipeListRef = useRef(null);

  const pagesCount = Math.max(
    1,
    Math.floor(randomMeals.length / MEALS_PER_PAGE),
  );

  useEffect(() => {
    if (randomMeals.length === 0) {
      loadMeals();
    }
  }, []);

  async function loadMeals() {
    setIsLoading(true);

    const newMeals = await mealsLoader(randomMeals);
    setRandomMeals(newMeals);

    setIsLoading(false);

    const pagesCount = Math.floor(newMeals.length / MEALS_PER_PAGE);

    if (pagesCount !== 1) {
      setTimeout(() => {
        recipeListRef.current?.scrollIntoView();
      }, 20);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (inputText !== "") {
      if (inputText <= pagesCount) {
        setCurrentPage(inputText);
      }
      inputRef.current.value = "";
    }
  }

  function onInputChange(e) {
    setInputText(e.target.value);
  }

  const mealsToShow = useMemo(() => {
    return randomMeals
      .filter((meal) => filters.categories.includes(meal.category))
      .filter((_, i) => currentPage === Math.floor(i / MEALS_PER_PAGE) + 1);
  }, [randomMeals, filters, currentPage]);

  function setCategories(categories) {
    categories.length
      ? setFilters({
          categories: [...categories],
        })
      : setFilters({
          categories: [...Object.keys(CATEGORIES)],
        });

    setCurrentPage(1);
  }

  return (
    <section className={styles["random-meals"]}>
      <div className={"container " + styles["random-meals__container"]}>
        <h2>Рецепты</h2>
        <ChipsList obj={CATEGORIES} setFilter={setCategories} />
        {isLoading && <p>Loading...</p>}
        {!isLoading && (
          <>
            <RecipeList meals={mealsToShow} ref={recipeListRef} />
          </>
        )}
        {randomMeals.length > 0 && (
          <div className={styles["navigation"]}>
            <div className={styles["buttons"]}>
              {currentPage !== 1 && (
                <button
                  className={styles["button_prev"]}
                  onClick={() => {
                    setCurrentPage((prev) => prev - 1);
                    recipeListRef.current?.scrollIntoView();
                  }}
                >
                  <svg
                    width="19"
                    height="13"
                    viewBox="0 0 19 13"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M6.43651 0.9922C6.05091 0.602913 5.42561 0.602808 5.04001 0.9922L0.347609 5.73146V5.73536L0.290009 5.79396C-0.0965919 6.18455 -0.0966911 6.81941 0.290009 7.20997L5.04001 12.0078C5.42561 12.3972 6.05091 12.3971 6.43651 12.0078C6.82321 11.6173 6.82321 10.9824 6.43651 10.5918L3.37601 7.49904H17.6123C18.1568 7.499 18.5996 7.05484 18.5996 6.50001C18.5996 5.94517 18.1568 5.50102 17.6123 5.50099H3.37601L6.43651 2.40822C6.82321 2.01763 6.82321 1.38278 6.43651 0.9922Z"
                      fill="#060606"
                    />
                  </svg>
                </button>
              )}
              <button
                className={styles["button_next"]}
                onClick={async () => {
                  setCurrentPage((prev) => prev + 1);
                  if (pagesCount === currentPage && !isLoading) {
                    await loadMeals();
                  }
                  recipeListRef.current?.scrollIntoView();
                }}
              >
                Следующая страница
                <svg
                  width="19"
                  height="13"
                  viewBox="0 0 19 13"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M12.1631 0.9922C12.5487 0.602913 13.174 0.602808 13.5596 0.9922L18.252 5.73146V5.73536L18.3096 5.79396C18.6962 6.18455 18.6963 6.81941 18.3096 7.20997L13.5596 12.0078C13.174 12.3972 12.5487 12.3971 12.1631 12.0078C11.7764 11.6173 11.7764 10.9824 12.1631 10.5918L15.2236 7.49904H0.987305C0.442801 7.499 1.49608e-05 7.05484 0 6.50001C0 5.94517 0.442792 5.50102 0.987305 5.50099H15.2236L12.1631 2.40822C11.7764 2.01763 11.7764 1.38278 12.1631 0.9922Z" />
                </svg>
              </button>
            </div>
            <form className={styles["page-form"]} onSubmit={handleSubmit}>
              <label>
                Страница
                <input
                  className={styles["page-input"]}
                  value={Math.min(currentPage, pagesCount)}
                  type="number"
                  min={1}
                  max={pagesCount}
                  ref={inputRef}
                  onChange={onInputChange}
                  required
                />
                из {pagesCount}
              </label>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}
