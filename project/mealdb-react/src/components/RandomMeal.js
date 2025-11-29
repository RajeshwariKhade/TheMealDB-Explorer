import { fetchRandomMeal } from "../api";
import { useNavigate } from "react-router-dom";

export default function RandomMeal() {
  const navigate = useNavigate();

  const loadRandom = async () => {
    const data = await fetchRandomMeal();
    if (data.meals) {
      navigate(`/meal/${data.meals[0].idMeal}`);
    }
  };

  return (
    <button onClick={loadRandom}>I'm Feeling Hungry</button>
  );
}
