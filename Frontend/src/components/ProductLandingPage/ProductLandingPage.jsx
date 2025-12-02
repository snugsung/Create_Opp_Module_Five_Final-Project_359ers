import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useCartDispatch } from "../checkout-page/CartContext";
import * as Constants from "../../utils/constants";
import HttpHelper from "../../utils/HttpHelper";
import styles from "./ProductLandingPage.module.css";

/**
 * ProductLandingPage Component
 *
 * Full-page view for a single product accessed via /product/:id
 * Includes: long description, category, type, price, larger image,
 * wishlist/favorites buttons, add to cart, and color choices.
 *
 * @return component
 */
const ProductLandingPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useCartDispatch();
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedColor, setSelectedColor] = useState('#000000');
  const [isFavorite, setIsFavorite] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);

  // Debug logging
  console.log("ProductLandingPage - ID from URL:", id);
  console.log("Base URL:", Constants.BASE_URL_API);
  console.log("Products endpoint:", Constants.PRODUCTS_ENDPOINT);

  // Fetch product data
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError(null);
        
        console.log("Starting fetch for product ID:", id);
        
        // Try different endpoint formats since backend has trailing slash
        const endpoint = `${Constants.PRODUCTS_ENDPOINT}/${id}/`;
        console.log("Trying endpoint:", endpoint);
        
        const response = await HttpHelper(endpoint, 'GET');
        console.log("Response status:", response.status);
        console.log("Response headers:", response.headers);
        
        if (!response.ok) {
          if (response.status === 404) {
            throw new Error(`Product with ID ${id} not found (404)`);
          } else if (response.status === 500) {
            throw new Error(`Server error (500) while fetching product`);
          } else {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
          }
        }
        
        const data = await response.json();
        console.log("Product data received:", data);
        
        if (!data) {
          throw new Error("No product data returned from server");
        }
        
        setProduct(data);
        setSelectedColor(data.primaryColorCode || '#000000');
        
      } catch (err) {
        console.error("Error fetching product:", err);
        setError(err.message || "Failed to load product. Please try again.");
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    if (id && !isNaN(parseInt(id))) {
      fetchProduct();
    } else if (id) {
      setError(`Invalid product ID: "${id}". ID must be a number.`);
      setLoading(false);
    } else {
      setError("No product ID provided in URL");
      setLoading(false);
    }
  }, [id]);

  // Log state changes for debugging
  useEffect(() => {
    console.log("State updated:", { product, loading, error });
  }, [product, loading, error]);

  // Generate a longer description (200-500 chars)
  const generateLongDescription = (product) => {
    if (!product) return '';
    
    return `Discover the ultimate performance with our ${product.name}. Designed specifically for ${product.department?.toLowerCase()} athletes who demand excellence, this premium ${product.category?.toLowerCase()} gear combines innovative technology with superior craftsmanship. The ${product.type?.toLowerCase()} features advanced materials that provide exceptional durability, flexibility, and comfort for all your activities. Whether you're training for competition or enjoying recreational sports, this product delivers outstanding performance and style. Engineered with precision and tested for reliability, it's the perfect choice for athletes at every level who want to elevate their game.`;
  };

  // Color label helper function
  const getColorLabel = (rawColor) => {
    const value = (rawColor?.toString().trim().toLowerCase()) || "";
    
    if (!value || value === "null" || value === "undefined") return "Not specified";
    
    switch (value) {
      case "#000000": return "Black";
      case "#ffffff": return "White";
      case "#39add1":
      case "#3079ab": return "Blue";
      case "#c25975":
      case "#838cc7":
      case "#7d669e":
      case "#f092b0": return "Purple";
      case "#e15258": return "Red";
      case "#f9845b": return "Orange";
      case "#53bbb4":
      case "#51b46d": return "Green";
      case "#e0ab18": return "Yellow";
      case "#637a91":
      case "#b7c0c7": return "Gray";
      default: break;
    }
    
    if (value.includes("red")) return "Red";
    if (value.includes("blue")) return "Blue";
    if (value.includes("green")) return "Green";
    if (value.includes("black")) return "Black";
    if (value.includes("white")) return "White";
    if (value.includes("grey") || value.includes("gray")) return "Gray";
    if (value.includes("yellow")) return "Yellow";
    if (value.includes("orange")) return "Orange";
    if (value.includes("purple")) return "Purple";
    if (value.includes("pink")) return "Pink";
    if (value.includes("brown")) return "Brown";
    if (value.includes("navy")) return "Navy";
    if (value.includes("teal")) return "Teal";
    if (value.includes("maroon")) return "Maroon";
    
    return value;
  };

  // Color options based on product data
  const colorOptions = product ? [
    { 
      code: product.primaryColorCode || '#000000', 
      name: getColorLabel(product.primaryColorCode || '#000000'),
      label: "Primary Color"
    },
    { 
      code: product.secondaryColorCode || '#ffffff', 
      name: getColorLabel(product.secondaryColorCode || '#ffffff'),
      label: "Secondary Color"
    }
  ].filter(color => color.code && color.code !== "#ffffff" && color.name !== "Not specified") : [];

  // Generate price if not available from backend
  const getPrice = () => {
    // Generate a realistic price based on product type/category
    let basePrice = 79.99;
    
    if (product) {
      if (product.category === "Golf") basePrice = 129.99;
      else if (product.category === "Soccer") basePrice = 89.99;
      else if (product.category === "Basketball") basePrice = 99.99;
      else if (product.category === "Hockey") basePrice = 149.99;
      else if (product.category === "Football") basePrice = 109.99;
      else if (product.category === "Running") basePrice = 119.99;
      else if (product.category === "Baseball") basePrice = 79.99;
      else if (product.category === "Skateboarding") basePrice = 69.99;
      else if (product.category === "Boxing") basePrice = 59.99;
      else if (product.category === "Weightlifting") basePrice = 89.99;
    }
    
    return basePrice;
  };

  const handleAddToCart = () => {
    if (!product) return;
    
    dispatch({
      type: 'add',
      product: {
        id: product.id,
        title: product.name,
        price: getPrice(),
        description: product.description,
        quantity: 1,
      },
    });
    
    // Show success message
    alert(`${product.name} has been added to your cart!`);
  };

  const toggleFavorite = () => {
    setIsFavorite(!isFavorite);
  };

  const toggleWishlist = () => {
    setIsWishlisted(!isWishlisted);
  };

  const handleBackClick = () => {
    navigate(-1); // Go back to previous page
  };

  if (loading) {
    return (
      <div className={styles.loadingContainer}>
        <div className={styles.loadingSpinner}></div>
        <p>Loading product details...</p>
        <p className={styles.debugInfo}>Product ID: {id}</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className={styles.errorContainer}>
        <h2>Product Not Found</h2>
        <p className={styles.errorMessage}>{error || "The product you're looking for doesn't exist."}</p>
        <div className={styles.debugInfo}>
          <p>Tried to fetch product with ID: {id}</p>
          <p>Endpoint: {Constants.BASE_URL_API}{Constants.PRODUCTS_ENDPOINT}/{id}/</p>
        </div>
        <div className={styles.errorActions}>
          <button onClick={handleBackClick} className={styles.backButton}>
            ← Go Back
          </button>
          <button onClick={() => navigate('/')} className={styles.homeButton}>
            Return to Home
          </button>
        </div>
      </div>
    );
  }

  const imageSrc = product.image || Constants.PLACEHOLDER_IMAGE;
  const longDescription = generateLongDescription(product);
  const price = getPrice();

  return (
    <div className={styles.landingPageContainer}>
      {/* Back button */}
      <button onClick={handleBackClick} className={styles.backButton}>
        ← Back to Products
      </button>

      {/* Debug info - remove in production */}
      <div className={styles.debugInfo} style={{ display: 'none' }}>
        <p>Product ID: {product.id}</p>
        <p>Has image: {product.image ? 'Yes' : 'No'}</p>
        <p>Primary Color: {product.primaryColorCode}</p>
        <p>Secondary Color: {product.secondaryColorCode}</p>
      </div>

      {/* Main content */}
      <div className={styles.content}>
        {/* Left Column: Image and Color Selection */}
        <div className={styles.leftColumn}>
          <div className={styles.imageContainer}>
            <img
              src={imageSrc}
              alt={product.name}
              className={styles.image}
              onError={(e) => {
                console.error("Image failed to load:", imageSrc);
                e.target.src = Constants.PLACEHOLDER_IMAGE;
              }}
            />
          </div>
          
          {/* Color Selection - Only show if we have valid colors */}
          {colorOptions.length > 0 ? (
            <div className={styles.colorSection}>
              <h3 className={styles.colorTitle}>Available Colors</h3>
              <div className={styles.colorOptions}>
                {colorOptions.map((color, index) => (
                  <div 
                    key={index}
                    className={`${styles.colorOption} ${selectedColor === color.code ? styles.selectedColor : ''}`}
                    onClick={() => setSelectedColor(color.code)}
                  >
                    <div className={styles.colorSwatch}>
                      <div 
                        className={styles.colorPreview}
                        style={{ backgroundColor: color.code }}
                      />
                    </div>
                    <span className={styles.colorName}>
                      {color.label}: <strong>{color.name}</strong>
                    </span>
                  </div>
                ))}
              </div>
              <div className={styles.selectedColorInfo}>
                <span className={styles.selectedLabel}>Selected Color:</span>
                <div className={styles.selectedSwatch}>
                  <div 
                    className={styles.colorPreview}
                    style={{ backgroundColor: selectedColor }}
                  />
                </div>
                <span className={styles.selectedColorName}>
                  {getColorLabel(selectedColor)}
                </span>
              </div>
            </div>
          ) : (
            <div className={styles.colorSection}>
              <h3 className={styles.colorTitle}>Color Options</h3>
              <p className={styles.noColorsMessage}>No specific color options available for this product.</p>
            </div>
          )}
        </div>

        {/* Right Column: Product Details */}
        <div className={styles.rightColumn}>
          {/* Product Category Badge */}
          <div className={styles.categoryBadge}>
            {product.category || "Sports Gear"}
          </div>
          
          {/* Product Name */}
          <h1 className={styles.productName}>{product.name || "Unnamed Product"}</h1>
          
          {/* Department and Type */}
          <div className={styles.productMeta}>
            <span className={styles.department}>{product.department || "Unspecified"}</span>
            <span className={styles.type}>{product.type || "Equipment"}</span>
          </div>
          
          {/* Price */}
          <div className={styles.priceSection}>
            <span className={styles.price}>${price.toFixed(2)}</span>
            {product.releaseDate && (
              <span className={styles.releaseDate}>
                Released: {new Date(product.releaseDate).toLocaleDateString('en-US', { 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </span>
            )}
            {product.active !== undefined && (
              <span className={styles.status}>
                Status: <strong>{product.active ? 'In Stock' : 'Out of Stock'}</strong>
              </span>
            )}
          </div>
          
          {/* Short Description */}
          <div className={styles.shortDescription}>
            <p>{product.description || "No description available."}</p>
          </div>
          
          {/* Long Description */}
          <div className={styles.descriptionSection}>
            <h3 className={styles.descriptionTitle}>Product Details</h3>
            <p className={styles.longDescription}>{longDescription}</p>
          </div>
          
          {/* Product Specifications */}
          <div className={styles.specifications}>
            <div className={styles.specItem}>
              <strong>Category:</strong> {product.category || "N/A"}
            </div>
            <div className={styles.specItem}>
              <strong>Type:</strong> {product.type || "N/A"}
            </div>
            <div className={styles.specItem}>
              <strong>Department:</strong> {product.department || "N/A"}
            </div>
            {product.styleNumber && (
              <div className={styles.specItem}>
                <strong>Style #:</strong> {product.styleNumber}
              </div>
            )}
            {product.globalProductCode && (
              <div className={styles.specItem}>
                <strong>Product Code:</strong> {product.globalProductCode}
              </div>
            )}
            {product.active !== undefined && (
              <div className={styles.specItem}>
                <strong>Availability:</strong> {product.active ? '✅ In Stock' : '❌ Out of Stock'}
              </div>
            )}
          </div>
          
          {/* Action Buttons */}
          <div className={styles.actionButtons}>
            <button 
              className={`${styles.actionButton} ${styles.addToCartButton}`}
              onClick={handleAddToCart}
              disabled={product.active === false}
            >
              <span className={styles.buttonIcon}>🛒</span>
              {product.active === false ? 'Out of Stock' : 'Add to Cart'}
            </button>
            
            <div className={styles.secondaryButtons}>
              <button 
                className={`${styles.actionButton} ${styles.wishlistButton} ${isWishlisted ? styles.active : ''}`}
                onClick={toggleWishlist}
              >
                <span className={styles.buttonIcon}>
                  {isWishlisted ? '⭐' : '☆'}
                </span>
                {isWishlisted ? 'In Wishlist' : 'Add to Wishlist'}
              </button>
              
              <button 
                className={`${styles.actionButton} ${styles.favoriteButton} ${isFavorite ? styles.active : ''}`}
                onClick={toggleFavorite}
              >
                <span className={styles.buttonIcon}>
                  {isFavorite ? '❤️' : '🤍'}
                </span>
                {isFavorite ? 'Favorited' : 'Add to Favorites'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductLandingPage;