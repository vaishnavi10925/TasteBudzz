import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import SmallRecipeCard from "../ReuseComp/SmallRecipeCard";
import { useDispatch } from "react-redux";
import { setPageTitle } from "../utils/titleSlice";

function MealTypeRecipes() {
  const { mealType } = useParams();
  const [recipes, setRecipes] = useState([]);
  const dispatch = useDispatch();
  useEffect(() => {
  dispatch(setPageTitle(`${mealType} Recipes`));
}, [mealType]);

  const [loading,setLoading]=useState(true);
  const[error,setError]=useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    fetch(`https://dummyjson.com/recipes/meal-type/${mealType}`)
      .then((res) => res.json())
      .then((data) => setRecipes(data.recipes));
  }, [mealType]);

  return (
    <div className="recipes-container">
    <h2 className="recipe-title">{mealType.toUpperCase()} Recipes</h2>
    <div className="recipes-grid">
    {recipes.map((item) => (
    <SmallRecipeCard key={item.id} item={item} />
    ))}
    </div>
    </div>
  );
}

export default MealTypeRecipes;
