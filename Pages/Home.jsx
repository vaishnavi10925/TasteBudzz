import React,{useEffect} from "react";
import MealsType from "../Components/MealsType";
import TopRatedRecipes from "../Components/TopRatedRecipes";
import { useDispatch } from "react-redux";
import { setPageTitle } from "../utils/titleSlice";


function Home() {
  const dispatch = useDispatch();
  useEffect(()=>{
    dispatch(setPageTitle("Home"));
  },[]);
  return (
    <div>
      <MealsType />
      <TopRatedRecipes />
    </div>
  );
}

export default Home;
