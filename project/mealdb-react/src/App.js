import { Routes, Route, Link } from "react-router-dom";
import HomePage from "./pages/HomePage";
import CategoryPage from "./pages/CategoryPage";
import MealDetailPage from "./pages/MealDetailPage";

function App() {
  return (
    <div className="container">
      <header>
        <h1>
          <Link to="/" className="header-link">TheMealDB Explorer</Link>
        </h1>
      </header>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/category/:categoryName" element={<CategoryPage />} />
        <Route path="/meal/:mealId" element={<MealDetailPage />} />
      </Routes>
    </div>
  );
}

export default App;
