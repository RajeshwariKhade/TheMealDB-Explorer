const API_BASE = "http://localhost:8080/api";

export const fetchCategories = () =>
  fetch(`${API_BASE}/categories`).then(res => res.json());

export const searchMeals = (name) =>
  fetch(`${API_BASE}/search?name=${name}`).then(res => res.json());

export const fetchByCategory = (category) =>
  fetch(`${API_BASE}/category?name=${category}`).then(res => res.json());

export const fetchRandomMeal = () =>
  fetch(`${API_BASE}/random`).then(res => res.json());

export const fetchMealById = (id) =>
  fetch(`${API_BASE}/meal/${id}`).then(res => res.json());
