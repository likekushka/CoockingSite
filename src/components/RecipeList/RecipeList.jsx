import recipeListStyles from "./recipelist.module.css";
import RecipeCard from "@/components/RecipeCard/RecipeCard.jsx";
import { useNavigate } from "react-router-dom";

export default function RecipeList({ meals, ref }) {
  const navigate = useNavigate();

  function onCardClick(id) {
    navigate(`/meal/${id}`);
  }

  return (
    <div className={recipeListStyles["recipe-list"]} ref={ref}>
      {meals.map((meal) => {
        return (
          <RecipeCard
            key={meal.id}
            title={meal.title}
            img={meal.img}
            onClick={() => onCardClick(meal.id)}
          />
        );
      })}
    </div>
  );
}
