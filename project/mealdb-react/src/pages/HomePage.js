import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import SearchBar from "../components/SearchBar";
import RandomMeal from "../components/RandomMeal";
import CategoryList from "../components/CategoryList";

export default function HomePage() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/api/categories")
      .then(res => res.json())
      .then(data => setCategories(data.categories || []));
  }, []);

  const handleSearch = (query) => {
    if (!query) return;

    fetch(`http://localhost:8080/api/search?name=${query}`)
      .then(res => res.json())
      .then(data => {
        if (data.meals) {
          navigate(`/meal/${data.meals[0].idMeal}`);
        } else {
          alert("Meal not found!");
        }
      });
  };

  const goToCategory = (category) => {
    navigate(`/category/${category}`);
  };

  return (
    <div>
      <SearchBar onSearch={handleSearch} />
      <RandomMeal />
      <h2>Categories</h2>
      <CategoryList categories={categories} onSelect={goToCategory} />
    </div>
  );
}
