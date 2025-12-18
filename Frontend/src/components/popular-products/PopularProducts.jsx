import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import HttpHelper from "../../utils/HttpHelper";
import { redirectToError } from "../../utils/errorRedirect";
import styles from "./PopularProducts.module.css";

const PopularProducts = () => {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchPopularProducts();
  }, []);

  const fetchPopularProducts = async () => {
    try {
      const response = await HttpHelper("/products", "GET");

      // Redirect to error page if API response is not OK
      if (!response.ok) {
        redirectToError(navigate, response);
        return;
      }

      const allProducts = await response.json();
      const popularProducts = allProducts.slice(0, 4);
      setProducts(popularProducts);
    } catch (error) {
      // Redirect to error page for network failures (backend down)
      redirectToError(navigate, error);
    }
  };

  if (products.length === 0) {
    return null;
  }

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h2 className={styles.title}>What&apos;s Hot</h2>
        <p className={styles.subtitle}>Trending This Week</p>
      </div>

      <div className={styles.productsGrid}>
        {products.map((product, index) => (
          <HotProductCard key={product.id} product={product} index={index} />
        ))}
      </div>
    </section>
  );
};

const HotProductCard = ({ product, index }) => {
  const featuredImages = [
    "/images/womens-running-shoe-featured.webp",
    "/images/kids-boxing-gloves-featured.webp",
    "/images/mens-ice-skates-featured.webp",
    "/images/mens-golf-clubs-featured.webp",
  ];

  const featuredTitles = [
    "AirGlide Women's Pro",
    "Junior Champ Gloves",
    "BladeMaster Ice Skates",
    "Precision Pro Clubs",
  ];

  const featuredCategories = ["Running", "Boxing", "Hockey", "Golf"];

  const imageUrl = featuredImages[index] || "/images/placeholder.webp";
  const productTitle = featuredTitles[index] || product.name;
  const displayCategory = featuredCategories[index] || product.category;

  return (
    <div className={styles.card}>
      <div className={styles.imageContainer}>
        <img
          src={imageUrl}
          alt={`${product.demographic} ${displayCategory} - ${productTitle}`}
          className={styles.productImage}
        />

        <span className={styles.rankingBadge}>#{index + 1}</span>

        <div className={styles.overlay}>
          <div className={styles.productInfo}>
            <span className={styles.demographic}>{product.demographic}</span>
            <h3 className={styles.productTitle}>{productTitle}</h3>
            <span className={styles.category}>{displayCategory}</span>
          </div>

          <button className={styles.viewButton}>Shop Now</button>
        </div>
      </div>
    </div>
  );
};

export default PopularProducts;
