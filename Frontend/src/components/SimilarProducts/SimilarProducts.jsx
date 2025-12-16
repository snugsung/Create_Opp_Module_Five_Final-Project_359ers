// src/components/product-landing-page/SimilarProducts.jsx
import { Link } from "react-router-dom";
import styles from "./SimilarProducts.module.css";

/**
 * SimilarProducts Component
 * 
 * Displays a list of similar products with just name and image
 * Links to their individual product pages
 * 
 * @param {Array} similarProducts - List of similar product objects
 * @param {number} currentProductId - ID of the current product (to exclude from list)
 */
const SimilarProducts = ({ similarProducts, currentProductId }) => {
  const filteredProducts = similarProducts
    .filter(product => product.id !== currentProductId)
    .slice(0, 3);

  if (filteredProducts.length === 0) {
    return null;
  }

  return (
    <div className={styles.similarProductsSection}>
      <h3 className={styles.sectionTitle}>You Might Also Like</h3>
      <div className={styles.productsGrid}>
        {filteredProducts.map((product) => (
          <Link 
            key={product.id} 
            to={`/product/${product.id}`}
            className={styles.productLink}
          >
            <div className={styles.productCard}>
              <div className={styles.imageContainer}>
                <img
                  src={product.image || "/images/placeholder.webp"}
                  alt={product.name}
                  className={styles.productImage}
                  onError={(e) => {
                    e.target.src = "/images/placeholder.webp";
                  }}
                />
              </div>
              <div className={styles.productInfo}>
                <h4 className={styles.productName}>{product.name}</h4>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default SimilarProducts;