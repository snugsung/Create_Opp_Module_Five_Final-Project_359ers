import { useState } from "react";
import { sportsCategories, petsCategories } from "./filtersData";

const FiltersSidebar = ({ selectedCategories, onFilterChange }) => {


  const handleCategoryChange = (category) => {
    let updatedCategories;
    if (selectedCategories.includes(category)) {
      updatedCategories=
        selectedCategories.filter((item) => item !== category);
    } else {
      updatedCategories=[...selectedCategories, category];
    }

  if (onFilterChange) {
    onFilterChange(updatedCategories);
  }
  };


  return (
    <aside classsName="filters-sidebar">
      <div className="filter-section">
        <h3>Sports Categories</h3>
        {sportsCategories.map((category) => (
          <label key={category} className="filter-item">
            <input
              type="checkbox"
              checked={selectedCategories.includes(category)}
              onChange={() => handleCategoryChange(category)}
            />
            {category}
          </label>
        ))}
      </div>

      <div className="filter-section">
        <h3>Pets Categories</h3>
        {petsCategories.map((category) => (
          <label key={category} className="filter-item">
            <input
              type="checkbox"
              checked={selectedCategories.includes(category)}
              onChange={() => handleCategoryChange(category)}
            />
            {category}
          </label>
        ))}
      </div>
    </aside>
  );
};

export default FiltersSidebar;
