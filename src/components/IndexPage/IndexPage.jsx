import RandomMealsList from "@/components/RandomMealsLIst/RandomMealsList.jsx";
import PopularMealsList from "@/components/PopularMealsList/PopularMealsList.jsx";

export default function IndexPage() {
  return (
    <>
      <PopularMealsList />
      <RandomMealsList />
    </>
  );
}
