import { useState } from "react";
import { sportsCategories, petsCategories } from "./filtersData";

const FiltersSidebar = () => {
  const [selectedCategories, setSelectedCategories] = useState([]);

  const handleCategoryChange = (category) => {
    if (selectedCategories.includes(category)) {
      setSelectedCategories(
        selectedCategories.filter((item) => item !== category)
      );
    } else {
      setSelectedCategories([...selectedCategories, category]);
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
