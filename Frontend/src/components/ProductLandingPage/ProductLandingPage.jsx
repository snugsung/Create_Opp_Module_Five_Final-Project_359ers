import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import * as Constants from "../../utils/constants";
import HttpHelper from "../../utils/HttpHelper";
import { useWishlist } from "../wishlist/WishlistContext";
import styles from "./ProductLandingPage.module.css";
import { useLoginModal } from "../login-modal/LoginModalContext";
import { redirectToError } from "../../utils/errorRedirect";
import SimilarProducts from "../SimilarProducts/SimilarProducts";

/**
 * ProductLandingPage Component
 *
 * Full-page view for a single product accessed via /product/:id
 * Takes up full screen with immersive product details.
 *
 * @return component
 */
const ProductLandingPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { addToWishlist } = useWishlist();
  const { showLogin } = useLoginModal();
  const isLoggedIn = !!sessionStorage.getItem("token");
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedColor, setSelectedColor] = useState("#000000");
  const [isFavorite, setIsFavorite] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [similarProducts, setSimilarProducts] = useState([]); // ADDED STATE

  // Fetch product data
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError(null);

        console.log("Fetching product ID:", id);
        const endpoint = `${Constants.PRODUCTS_ENDPOINT}/${id}/`;

        const response = await HttpHelper(endpoint, "GET");

        // Redirect to ErrorPage for any non-OK HTTP response (404/500/etc.)
        if (!response.ok) {
          redirectToError(navigate, response);
          return;
        }

        const data = await response.json();

        if (!data) {
          // If backend returned no data, treat as server-side issue
          redirectToError(navigate, { status: 500 });
          return;
        }

        setProduct(data);
        setSelectedColor(data.primaryColorCode || "#000000");
      } catch (err) {
        console.error("Error:", err);

        // Redirect to ErrorPage for network failures (backend down) or unexpected errors
        redirectToError(navigate, err);

        // Keep state consistent in case component is still mounted briefly
        setError(err?.message || "Failed to load product");
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    // Validate the id from the route
    if (id && !isNaN(parseInt(id))) {
      fetchProduct();
    } else {
      // Invalid ID -> treat like a 404
      redirectToError(navigate, { status: 404 });

      // Keep local state consistent if the component renders momentarily
      setError("Invalid product ID");
      setLoading(false);
    }
  }, [id, navigate]);

  // Fetch similar products
  useEffect(() => {
    const fetchSimilarProducts = async () => {
      if (!product) return;
      
      try {
        // Fetch all products
        const response = await HttpHelper(Constants.PRODUCTS_ENDPOINT, "GET");
        
        if (response.ok) {
          const allProducts = await response.json();
          
          // Filter products by same category, excluding current product
          const similar = allProducts.filter(p => 
            p.category === product.category && 
            p.id !== product.id
          );
          
          // If we have enough products in same category, use them
          if (similar.length >= 3) {
            setSimilarProducts(similar.slice(0, 6)); // Get extra for better selection
          } else {
            // Fallback: products from same department
            const departmentSimilar = allProducts.filter(p => 
              p.department === product.department && 
              p.id !== product.id
            );
            setSimilarProducts(departmentSimilar.slice(0, 6));
          }
        }
      } catch (error) {
        console.error("Error fetching similar products:", error);
        setSimilarProducts([]);
      }
    };

    if (product) {
      fetchSimilarProducts();
    }
  }, [product]);

  // Generate a longer description
  const generateLongDescription = (product) => {
    if (!product) return "";

    return `Experience premium performance with our ${
      product.name
    }. Engineered for ${product.department?.toLowerCase()} athletes who demand excellence, this ${product.category?.toLowerCase()} ${product.type?.toLowerCase()} combines cutting-edge technology with superior craftsmanship. Featuring advanced materials that provide exceptional durability, flexibility, and comfort for all your activities. Whether you're training for competition or enjoying recreational sports, this product delivers outstanding performance and style. Precision-engineered and rigorously tested for reliability, it's the perfect choice for athletes at every level looking to elevate their game. The attention to detail in design ensures optimal fit and function, making it a standout addition to any sports enthusiast's collection.`;
  };

  // Color label helper
  const getColorLabel = (rawColor) => {
    const value = rawColor?.toString().trim().toLowerCase() || "";

    if (!value || value === "null") return "Classic";

    switch (value) {
      case "#000000":
        return "Black";
      case "#ffffff":
        return "White";
      case "#39add1":
      case "#3079ab":
        return "Blue";
      case "#c25975":
      case "#838cc7":
      case "#7d669e":
      case "#f092b0":
        return "Purple";
      case "#e15258":
        return "Red";
      case "#f9845b":
        return "Orange";
      case "#53bbb4":
      case "#51b46d":
        return "Green";
      case "#e0ab18":
        return "Yellow";
      case "#637a91":
      case "#b7c0c7":
        return "Gray";
      default:
        break;
    }

    return "Custom";
  };

  // Color options
  const colorOptions = product
    ? [
        {
          code: product.primaryColorCode || "#000000",
          name: getColorLabel(product.primaryColorCode),
          label: "Primary",
        },
        {
          code: product.secondaryColorCode || "#ffffff",
          name: getColorLabel(product.secondaryColorCode),
          label: "Secondary",
        },
      ].filter((color) => color.code && color.code !== "#ffffff")
    : [];

  // Generate price
  const getPrice = () => {
    let basePrice = 79.99;
    if (product) {
      const category = product.category?.toLowerCase();
      if (category === "golf") basePrice = 129.99;
      else if (category === "soccer") basePrice = 89.99;
      else if (category === "basketball") basePrice = 99.99;
      else if (category === "hockey") basePrice = 149.99;
      else if (category === "football") basePrice = 109.99;
      else if (category === "running") basePrice = 119.99;
      else if (category === "baseball") basePrice = 79.99;
      else if (category === "skateboarding") basePrice = 69.99;
      else if (category === "boxing") basePrice = 59.99;
      else if (category === "weightlifting") basePrice = 89.99;
    }
    return basePrice;
  };

  const handleAddToCart = () => {
    if (!product) return;

    if (!isLoggedIn) {
      // If user is not logged in, show the login modal and
      // after successful login, add the item to the cart
      showLogin("Please log in to continue.", () => {
        addToCart(product.id, 1);
      });
      return;
    }

    addToCart(product.id, 1);
    alert(`${product.name} added to cart!`);
  };

  const toggleFavorite = () => setIsFavorite(!isFavorite);
  const handleBackClick = () => navigate(-1);

  if (loading) {
    return (
      <div className={styles.fullScreenLoading}>
        <div className={styles.loadingSpinner}></div>
        <p>Loading product details...</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className={styles.fullScreenError}>
        <h2>Product Not Found</h2>
        <p>{error || "The product doesn't exist."}</p>
        <button onClick={handleBackClick} className={styles.backButton}>
          ← Go Back
        </button>
      </div>
    );
  }

  const imageSrc = product.image || Constants.PLACEHOLDER_IMAGE;
  const longDescription = generateLongDescription(product);
  const price = getPrice();

  const handleWishlistClick = (product, event) => {
    if (event) {
      event.stopPropagation();
      event.preventDefault();
    }

    if (!isLoggedIn) {
      // If user is not logged in, show the login modal and
      // after successful login, add the item to the wishlist
      showLogin("Please log in to continue.", () => {
        addToWishlist({
          id: product.id,
          productId: product.id,
          title: product.name,
          price: product.price,
          image: product.image,
          description: product.description,
          quantity: 1,
        });
        setIsWishlisted(true);
      });
      return;
    }

    addToWishlist({
      id: product.id,
      productId: product.id,
      title: product.name,
      price: product.price,
      image: product.image,
      description: product.description,
      quantity: 1,
    });
    setIsWishlisted(true);
  };

  return (
    <div className={styles.fullScreenContainer}>
      <header className={styles.landingHeader}>
        <button onClick={handleBackClick} className={styles.backButton}>
          ← Back
        </button>
        <div className={styles.headerTitle}>
          <span className={styles.brandLogo}>359sports</span>
          <span className={styles.productCategory}>{product.category}</span>
        </div>
        <div className={styles.headerActions}>
          <button className={styles.headerButton} onClick={() => navigate("/")}>
            Home
          </button>
          <button
            className={styles.headerButton}
            onClick={() => navigate("/checkout")}
          >
            Cart
          </button>
        </div>
      </header>

      {/* Main content - full width */}
      <main className={styles.landingMain}>
        <div className={styles.productHero}>
          <div className={styles.imageColumn}>
            <div>
              {/* Large image section */}
              <div className={styles.imageWrapper}>
                <img
                  src={imageSrc}
                  alt={product.name}
                  className={styles.heroImage}
                  onError={(e) => {
                    e.target.src = Constants.PLACEHOLDER_IMAGE;
                  }}
                />

                {/* Color selection on image overlay */}
                {colorOptions.length > 0 && (
                  <div className={styles.imageColorSelector}>
                    <div className={styles.colorSelectorTitle}>Select Color</div>
                    <div className={styles.colorSelectorOptions}>
                      {colorOptions.map((color, index) => (
                        <button
                          key={index}
                          className={`${styles.colorSelectorButton} ${
                            selectedColor === color.code ? styles.selected : ""
                          }`}
                          onClick={() => setSelectedColor(color.code)}
                          style={{ backgroundColor: color.code }}
                          title={`${color.label}: ${color.name}`}
                        >
                          {selectedColor === color.code && (
                            <span className={styles.checkmark}>✓</span>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Action buttons placed below image */}
              <div className={styles.imageActionButtons}>
                <div className={styles.primaryActions}>
                  <button
                    className={styles.addToCartButton}
                    onClick={handleAddToCart}
                  >
                    <span className={styles.buttonIcon}>🛒</span>
                    Add to Cart • ${price.toFixed(2)}
                  </button>
                  <button
                    className={styles.buyNowButton}
                    onClick={handleAddToCart}
                  >
                    Buy Now
                  </button>
                </div>

                <div className={styles.secondaryActions}>
                  <button
                    className={`${styles.wishlistButton} ${
                      isWishlisted ? styles.active : ""
                    }`}
                    onClick={(e) => handleWishlistClick(product, e)}
                  >
                    <span className={styles.buttonIcon}>
                      {isWishlisted ? "⭐" : "☆"}
                    </span>
                    {isWishlisted ? "Saved" : "Wishlist"}
                  </button>
                  <button
                    className={`${styles.favoriteButton} ${
                      isFavorite ? styles.active : ""
                    }`}
                    onClick={toggleFavorite}
                  >
                    <span className={styles.buttonIcon}>
                      {isFavorite ? "❤️" : "🤍"}
                    </span>
                    {isFavorite ? "Favorited" : "Favorite"}
                  </button>
                  <button className={styles.shareButton}>
                    <span className={styles.buttonIcon}>↗️</span>
                    Share
                  </button>
                </div>
              </div>

              {/* MOVED: Similar Products Section - NOW UNDER ACTION BUTTONS */}
              {similarProducts.length > 0 && (
                <SimilarProducts 
                  similarProducts={similarProducts} 
                  currentProductId={product.id} 
                />
              )}
            </div>
          </div>

          {/* Product details panel */}
          <div className={styles.productDetailsPanel}>
            <div className={styles.productHeader}>
              <div className={styles.productBadges}>
                <span className={styles.departmentBadge}>{product.department}</span>
                <span className={styles.typeBadge}>{product.type}</span>
              </div>
              <h1 className={styles.productTitle}>{product.name}</h1>
              <div className={styles.productRating}>
                <span className={styles.stars}>★★★★☆</span>
                <span className={styles.reviewCount}>(24 reviews)</span>
              </div>
            </div>

            {/* Price section */}
            <div className={styles.priceSection}>
              <div className={styles.priceDisplay}>
                <span className={styles.price}>${price.toFixed(2)}</span>
                <span className={styles.priceNote}>
                  Free Shipping • 30-Day Returns
                </span>
              </div>
              {product.releaseDate && (
                <div className={styles.releaseInfo}>
                  <span className={styles.releaseLabel}>New Release:</span>
                  <span className={styles.releaseDate}>
                    {new Date(product.releaseDate).toLocaleDateString("en-US", {
                      month: "long",
                      year: "numeric",
                    })}
                  </span>
                </div>
              )}
            </div>

            {/* Color selection */}
            {colorOptions.length > 0 && (
              <div className={styles.colorSection}>
                <h3 className={styles.sectionTitle}>
                  Color:{" "}
                  <span className={styles.selectedColorName}>
                    {getColorLabel(selectedColor)}
                  </span>
                </h3>
                <div className={styles.colorOptionsGrid}>
                  {colorOptions.map((color, index) => (
                    <div
                      key={index}
                      className={`${styles.colorOptionCard} ${
                        selectedColor === color.code ? styles.active : ""
                      }`}
                      onClick={() => setSelectedColor(color.code)}
                    >
                      <div
                        className={styles.colorOptionSwatch}
                        style={{ backgroundColor: color.code }}
                      />
                      <div className={styles.colorOptionInfo}>
                        <div className={styles.colorOptionName}>{color.name}</div>
                        <div className={styles.colorOptionLabel}>{color.label}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Product description */}
            <div className={styles.descriptionSection}>
              <h3 className={styles.sectionTitle}>Description</h3>
              <p className={styles.shortDescription}>{product.description}</p>
              <p className={styles.longDescription}>{longDescription}</p>

              <div className={styles.featuresGrid}>
                <div className={styles.feature}>
                  <span className={styles.featureIcon}>✓</span>
                  <span className={styles.featureText}>Premium Materials</span>
                </div>
                <div className={styles.feature}>
                  <span className={styles.featureIcon}>✓</span>
                  <span className={styles.featureText}>Enhanced Performance</span>
                </div>
                <div className={styles.feature}>
                  <span className={styles.featureIcon}>✓</span>
                  <span className={styles.featureText}>Durable Construction</span>
                </div>
                <div className={styles.feature}>
                  <span className={styles.featureIcon}>✓</span>
                  <span className={styles.featureText}>Comfort Fit</span>
                </div>
              </div>
            </div>

            {/* Specifications */}
            <div className={styles.specifications}>
              <h3 className={styles.sectionTitle}>Specifications</h3>
              <div className={styles.specsGrid}>
                <div className={styles.specItem}>
                  <span className={styles.specLabel}>Category</span>
                  <span className={styles.specValue}>{product.category}</span>
                </div>
                <div className={styles.specItem}>
                  <span className={styles.specLabel}>Type</span>
                  <span className={styles.specValue}>{product.type}</span>
                </div>
                <div className={styles.specItem}>
                  <span className={styles.specLabel}>Department</span>
                  <span className={styles.specValue}>{product.department}</span>
                </div>

                {product.styleNumber && (
                  <div className={styles.specItem}>
                    <span className={styles.specLabel}>Style Number</span>
                    <span className={styles.specValue}>{product.styleNumber}</span>
                  </div>
                )}

                {product.globalProductCode && (
                  <div className={styles.specItem}>
                    <span className={styles.specLabel}>Product Code</span>
                    <span className={styles.specValue}>{product.globalProductCode}</span>
                  </div>
                )}
              </div>
            </div>
            {/* REMOVED: Similar Products Section from here */}
          </div>
        </div>
      </main>

      {/* Full-width footer for related products */}
      <footer className={styles.landingFooter}>
        <div className={styles.footerContent}>
          <p className={styles.footerNote}>
            Free shipping on orders over $50 • 30-day return policy • 1-year
            warranty
          </p>
          <button onClick={handleBackClick} className={styles.continueShopping}>
            ← Continue Shopping
          </button>
        </div>
      </footer>
    </div>
  );
};

export default ProductLandingPage;