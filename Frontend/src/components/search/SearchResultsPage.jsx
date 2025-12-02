import { useMemo } from "react";
import { useLocation } from "react-router-dom";

/**
 * @name SearchResultsPage
 * @description Placeholder for search results 
 * @return component
 */
const SearchResultsPage = () => {
  const { search } = useLocation();
  const params = useMemo(() => new URLSearchParams(search), [search]);
  const term = params.get("term") || "";

  return (
    <main>
      <h1 className="ms-5 mt-2 fs-4">Search results</h1>
      <p className="ms-5">You searched for: &quot;{term}&quot;</p>
      {/* Will eventually fetch products and show ProductCards here */}
    </main>
  );
};

export default SearchResultsPage;
