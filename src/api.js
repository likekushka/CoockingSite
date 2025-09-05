import MEALS_PER_PAGE from "@/constants/Meals.js";
const API_BASE_URL = "https://www.themealdb.com/api/json/v1/1/";

const endpoints = {
  randomMeal: "random.php",
  mealById: "lookup.php?i=",
  mealsByCategory: "filter.php?c=",
  search: "search.php?s=",
};

export async function getPopularMeals() {
  return await searchMeals();
}

export async function searchMeals(search = "") {
  const request = await fetch(`${API_BASE_URL}${endpoints.search}${search}`);
  const data = await request.json();

  if (data.meals === null) {
    return [];
  }

  return data.meals.map((meal) => formatMeal(meal));
}

export async function mealsLoader(existingMeals) {
  const randomMeals = await getRandomMeals(MEALS_PER_PAGE);
  const uniqueMeals = [...existingMeals];
  const ids = new Set(existingMeals.map((meal) => meal.id));

  addUniqueMeals(randomMeals, uniqueMeals, ids);

  while (uniqueMeals.length - existingMeals.length < MEALS_PER_PAGE) {
    const moreMeals = await getRandomMeals(
      MEALS_PER_PAGE - (uniqueMeals.length - existingMeals.length),
    );
    addUniqueMeals(moreMeals, uniqueMeals, ids);
  }

  // const mealTitles = await translateMealTitles(
  //   meals.map((meal) => meal.strMeal),
  // );

  return uniqueMeals;
}

async function getRandomMeals(count) {
  const reqs = Array.from({ length: count }, async () => {
    const request = await fetch(`${API_BASE_URL}${endpoints.randomMeal}`);
    return await request.json();
  });
  const results = await Promise.all(reqs);

  return results
    .map((result) => result.meals[0])
    .map((meal) => formatMeal(meal));
}

function formatMeal(meal) {
  const mealIngredients = Array.from({ length: 20 }).map(
    (_, i) => meal[`strIngredient${i + 1}`],
  );
  const mealMeasures = Array.from({ length: 20 }).map(
    (_, i) => meal[`strMeasure${i + 1}`],
  );

  return {
    title: meal.strMeal,
    id: meal.idMeal,
    img: meal.strMealThumb,
    area: meal.strArea,
    category: meal.strCategory,
    ingredients: mealIngredients,
    measures: mealMeasures,
    recipe: meal.strInstructions,
    translated: true,
  };
}

function addUniqueMeals(meals, uniqueMeals, ids) {
  for (const meal of meals) {
    if (!ids.has(meal.id)) {
      ids.add(meal.id);
      uniqueMeals.push(meal);
    }
  }
}

export async function getMealByID(id) {
  const request = await fetch(`${API_BASE_URL}${endpoints.mealById}${id}`);
  const result = await request.json();

  return formatMeal(result.meals[0]);
}
