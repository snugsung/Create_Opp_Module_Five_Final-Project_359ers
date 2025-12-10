import { sportsCategories, petsCategories } from "./filtersData";
import styles from "./FiltersSidebar.module.css";

const FiltersSidebar = ({ mode, selectedCategories, onFilterChange }) => {
  const handleCategoryChange = (category) => {
    let updatedCategories;
    if (selectedCategories.includes(category)) {
      updatedCategories = selectedCategories.filter(
        (item) => item !== category
      );
    } else {
      updatedCategories = [...selectedCategories, category];
    }

    if (onFilterChange) {
      onFilterChange(updatedCategories);
    }
  };

  return (
    <aside className={styles.sidebar}>
      {(mode === "sports" || mode === "search") && (
        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>Sports Categories</h3>
          {sportsCategories.map((category) => (
            <label key={category} className={styles.item}>
              <input
                type="checkbox"
                checked={selectedCategories.includes(category)}
                onChange={() => handleCategoryChange(category)}
              />
              {category}
            </label>
          ))}
        </div>
      )}

      {(mode === "pets" || mode === "search") && (
        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>Pets Categories</h3>
          {petsCategories.map((category) => (
            <label key={category} className={styles.item}>
              <input
                type="checkbox"
                checked={selectedCategories.includes(category)}
                onChange={() => handleCategoryChange(category)}
              />
              {category}
            </label>
          ))}
        </div>
      )}
    </aside>
  );
};

export default FiltersSidebar;
