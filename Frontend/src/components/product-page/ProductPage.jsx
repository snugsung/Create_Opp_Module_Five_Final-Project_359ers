import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ProductCard from "../product-card/ProductCard";
import styles from "./ProductPage.module.css";
import * as Constants from "../../utils/constants";
import fetchProducts from "./ProductPageService";
import NewProducts from "../product-card/NewProducts";

/**
 * @name ProductPage
 * @description fetches products from API and displays products as product cards
 * @return component
 */
const ProductPage = () => {
  const {demographic} = useParams();
  const [products, setProducts] = useState([]);
  const [apiError, setApiError] = useState(false);
  const newestProducts = products
    .sort((a, b) => new Date(b.releaseDate) - new Date(a.releaseDate)) // newest first
    .slice(0, 5); // take only the first 5

  useEffect(() => {
    fetchProducts(setProducts, setApiError, {demographic: demographic});
  }, [demographic]);

  return (
    <div>
      {apiError && (
        <p className={styles.errMsg} data-testid="errMsg">
          {Constants.API_ERROR}
        </p>
      )}
      <NewProducts products={newestProducts} />
      <div className={styles.app}>
        {products.map((product) => (
          <div key={product.id}>
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductPage;
