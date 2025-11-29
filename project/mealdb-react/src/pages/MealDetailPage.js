import { useEffect, useState } from "react";
import { fetchMealById } from "../api";
import { useParams } from "react-router-dom";

export default function MealDetailPage() {
  const { mealId } = useParams();
  const [meal, setMeal] = useState(null);

  useEffect(() => {
    fetchMealById(mealId).then((data) =>
      setMeal(data.meals ? data.meals[0] : null)
    );
  }, [mealId]);

  if (!meal) return <p>Loading...</p>;

  return (
    <div>
      <h2>{meal.strMeal}</h2>
      <img
        className="meal-detail-img"
        src={meal.strMealThumb}
        alt={meal.strMeal}
      />

      <h3>Ingredients</h3>
      <ul>
        {Object.keys(meal)
          .filter((key) => key.startsWith("strIngredient") && meal[key])
          .map((key) => (
            <li key={key}>{meal[key]}</li>
          ))}
      </ul>

      <h3>Instructions</h3>
      <p>{meal.strInstructions}</p>

      {meal.strYoutube && (
        <iframe
          width="560"
          height="315"
          src={meal.strYoutube.replace("watch?v=", "embed/")}
          allowFullScreen
        ></iframe>
      )}
    </div>
  );
}
