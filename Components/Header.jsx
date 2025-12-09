import React, {useState}from "react";
import { useNavigate } from "react-router-dom";
import SearchBar from "./SearchBar";
import SearchSuggestions from "./SearchSuggestions";

function Header() {
  const navigate = useNavigate();
  const [searchValue, setSearchValue] = useState("");

   function goToSearchPage() {
    navigate(`/search?q=${searchValue}`);
  }


  return (
    <header className="header">
      <h2 className="logo">TasteBudzz</h2>

      <div className="search-section">
        <SearchBar onSearch={(value) => setSearchValue(value)} /> 
        <button className="search-btn" onClick={goToSearchPage}>
          Search
          </button>
          {searchValue && <SearchSuggestions query={searchValue} />}

         </div>

      {/* //   <input className="search-input" */
      /* //     type="text"
      //     placeholder="Search recipes.."/>
      //   <button className="search-btn">Search</button>
      // </div> */}

      <div className="nav-buttons">
        <button className="nav-btn" onClick={() => navigate("/")}>
          Home
        </button>

        <button className="nav-btn" onClick={() => navigate("/login")}>
          Login
        </button>
      </div>
    </header>
  );
}

export default Header;
