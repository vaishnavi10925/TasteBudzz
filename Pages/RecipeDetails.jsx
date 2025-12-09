import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setPageTitle } from "../utils/titleSlice";

function RecipeDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
    if (!recipe) return;
      dispatch(setPageTitle(recipe.name));
    
  }, [recipe]);

  useEffect(() => {
    setLoading(true);
    setError(null);

    fetch(`https://dummyjson.com/recipes/${id}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetchdata");
        }
        return res.json();
      })
      .then((data) => {
        setRecipe(data);
      })
      .catch((err) => {
        console.error("err whiel fetching data:", err);
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <h2>Loading</h2>;
  }
  if (error) {
    return (
      <div>
        <h2> {error}</h2>
      </div>
    );
  }

  return (
    <div className="details-container">
      <div className="details-top">
        <img src={recipe.image} alt={recipe.name} className="details-image" />

        <div className="details-info">
        <h2 className="details-name">{recipe.name}</h2>
          <p className="details-rating">
            ⭐ {recipe.rating}  
            ({recipe.reviewCount} Reviews)</p>


          <p>Prep Time: {recipe.prepTimeMinutes} mins</p>
          <p>Cook Time: {recipe.cookTimeMinutes} mins</p>
          <p>Servings: {recipe.servings}</p>
          <p>Difficulty: {recipe.difficulty}</p>
          <p>Cuisine: {recipe.cuisine}</p>
          <p>Calories: {recipe.caloriesPerServing}</p>
        </div>
      </div>

      <h3 className="section-title">Ingredients</h3>
      <ol className="details-list">
        {recipe.ingredients.map((ing, index) => (
          <li key={index}>{ing}</li>
        ))}
      </ol>

 
      <h3 className="section-title">Instructions</h3>
      <ol className="details-list">
        {recipe.instructions.map((step, index) => (
          <li key={index}>{step}</li>
        ))}
      </ol>
    </div>
  );
}

export default RecipeDetails;
