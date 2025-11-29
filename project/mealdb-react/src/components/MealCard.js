import React from "react";
import { useNavigate } from "react-router-dom";

export default function MealCard({ meal }) {
  const navigate = useNavigate();

  const openMealDetail = () => {
    navigate(`/meal/${meal.idMeal}`);
  };

  return (
    <div className="meal-card" onClick={openMealDetail}>
      <img src={meal.strMealThumb} alt={meal.strMeal} />
      <h3>{meal.strMeal}</h3>
    </div>
  );
}
