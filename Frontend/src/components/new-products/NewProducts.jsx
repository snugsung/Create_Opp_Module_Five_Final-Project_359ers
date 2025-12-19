import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ProductCard from "../product-card/ProductCard";
import * as Constants from "../../utils/constants";
import HttpHelper from "../../utils/HttpHelper";
import { redirectToError } from "../../utils/errorRedirect";
import styles from "./NewProducts.module.css";
import Lottie from "lottie-react";
import snowAnimation from "../../assets/lottie/let-it-snow.json";

const NewProducts = () => {
  // Component state
  const [products, setProducts] = useState([]);

  const navigate = useNavigate();

  // Data fetching on mount
  useEffect(() => {
    const fetchNewProducts = async () => {
      try {
        const response = await HttpHelper(Constants.PRODUCTS_ENDPOINT, "GET");

        // Redirect to error page if API response is not OK
        if (!response.ok) {
          redirectToError(navigate, response);
          return;
        }

        const allProducts = await response.json();

        // Filter out Pets department so New Products shows only sports items
        const sportsOnlyProducts = allProducts.filter(
          (product) => product.department !== "Pets"
        );

        // Sort newest first
        const sortedProducts = [...sportsOnlyProducts].sort(
          (a, b) => new Date(b.releaseDate) - new Date(a.releaseDate)
        );

        // Select up to 5 products ensuring unique categories first
        const topProducts = [];
        const categoriesAdded = new Set();

        for (const product of sortedProducts) {
          if (!categoriesAdded.has(product.category)) {
            topProducts.push(product);
            categoriesAdded.add(product.category);
          }
          if (topProducts.length === 5) break;
        }

        // Fill remaining spots if fewer than 5
        if (topProducts.length < 5) {
          for (const product of sortedProducts) {
            if (!topProducts.includes(product)) {
              topProducts.push(product);
            }
            if (topProducts.length === 5) break;
          }
        }

        setProducts(topProducts);
      } catch (error) {
        // Redirect to error page for network failures (backend down)
        redirectToError(navigate, error);
      }
    };

    fetchNewProducts();
  }, [navigate]);

  // Hide section if no products
  if (products.length === 0) {
    return null;
  }

  // Render UI
  return (
    <section className={styles.section}>
      <div className={styles.snowLayer}>
        <Lottie animationData={snowAnimation} />
      </div>

      <div className={styles.header}>
        <h2 className={styles.title}>New Products</h2>
      </div>

      <div className={styles.grid}>
        {products.map((product) => (
          <div
            key={`${product.id}-${product.category}`}
            className={styles.cardWrapper}
          >
            <ProductCard product={product} showPrice={false} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default NewProducts;
