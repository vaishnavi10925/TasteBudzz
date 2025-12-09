import React from "react";
import { useNavigate } from "react-router-dom";
import ViewDetailsButton from "./ViewDetailsButton";

function SmallRecipeCard({ item }) {
const navigate = useNavigate();
return (
<div className="recipe-card">
    <img src={item.image} alt={item.name} className="recipe-image" />
   <h3 className="recipe-name">{item.name}</h3>
   <p className="recipe-rating">⭐ {item.rating} ({item.reviewCount} reviews)</p>

    <p className="recipe-time">

    Prep: {item.prepTimeMinutes}min | Cook: {item.cookTimeMinutes}min</p>
   <p className="recipe-servings">Servings: {item.servings}</p>
<ViewDetailsButton id={item.id} />
</div>
);
}

export default SmallRecipeCard;
