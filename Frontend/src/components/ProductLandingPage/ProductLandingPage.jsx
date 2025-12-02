import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useCartDispatch } from "../checkout-page/CartContext";
import * as Constants from "../../utils/constants";
import HttpHelper from "../../utils/HttpHelper";
import styles from "./ProductLandingPage.module.css";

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

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const response = await HttpHelper(`${Constants.PRODUCTS_ENDPOINT}/${id}`, 'GET');
        
        if (!response.ok) {
          throw new Error('Product not found');
        }
        
        const data = await response.json();
        setProduct(data);
        setSelectedColor(data.primaryColorCode || '#000000');
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const generateLongDescription = (product) => {
    if (!product) return '';
    
    return `Discover the ultimate performance with our ${product.name}. Designed specifically for ${product.department?.toLowerCase()} athletes who demand excellence, this premium ${product.category?.toLowerCase()} gear combines innovative technology with superior craftsmanship. The ${product.type?.toLowerCase()} features advanced materials that provide exceptional durability, flexibility, and comfort for all your activities. Whether you're training for competition or enjoying recreational sports, this product delivers outstanding performance and style. Engineered with precision and tested for reliability, it's the perfect choice for athletes at every level who want to elevate their game.`;
  };

  const getColorLabel = (rawColor) => {
    const value = (rawColor?.toString().trim().toLowerCase()) || "";
    
    if (!value) return "N/A";
    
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
    
    return rawColor;
  };

  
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
  ].filter(color => color.code) : [];

  const getPrice = () => {
    return product?.price || 79.99;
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

    alert('Product added to cart!');
  };

  const toggleFavorite = () => {
    setIsFavorite(!isFavorite);
  };

  const toggleWishlist = () => {
    setIsWishlisted(!isWishlisted);
  };

  const handleBackClick = () => {
    navigate(-1); 
  };

  if (loading) {
    return (
      <div className={styles.loadingContainer}>
        <div className={styles.loadingSpinner}></div>
        <p>Loading product details...</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className={styles.errorContainer}>
        <h2>Product Not Found</h2>
        <p>{error || "The product you're looking for doesn't exist."}</p>
        <button onClick={() => navigate('/')} className={styles.backButton}>
          Return to Home
        </button>
      </div>
    );
  }

  const imageSrc = product.image || Constants.PLACEHOLDER_IMAGE;
  const longDescription = generateLongDescription(product);
  const price = getPrice();

  return (
    <div className={styles.landingPageContainer}>
      <button onClick={handleBackClick} className={styles.backButton}>
        ← Back
      </button>

      <div className={styles.content}>
        <div className={styles.leftColumn}>
          <div className={styles.imageContainer}>
            <img
              src={imageSrc}
              alt={product.name}
              className={styles.image}
            />
          </div>
          
          {colorOptions.length > 0 && (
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
                      {color.label}: {color.name}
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
          )}
        </div>

        <div className={styles.rightColumn}>
          <div className={styles.categoryBadge}>
            {product.category}
          </div>
          
          <h1 className={styles.productName}>{product.name}</h1>
          
          <div className={styles.productMeta}>
            <span className={styles.department}>{product.department}</span>
            <span className={styles.type}>{product.type}</span>
          </div>
          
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
          </div>
          
          <div className={styles.shortDescription}>
            <p>{product.description}</p>
          </div>
          
          <div className={styles.descriptionSection}>
            <h3 className={styles.descriptionTitle}>Product Details</h3>
            <p className={styles.longDescription}>{longDescription}</p>
          </div>
          
          <div className={styles.specifications}>
            <div className={styles.specItem}>
              <strong>Category:</strong> {product.category}
            </div>
            <div className={styles.specItem}>
              <strong>Type:</strong> {product.type}
            </div>
            <div className={styles.specItem}>
              <strong>Department:</strong> {product.department}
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
                <strong>Status:</strong> {product.active ? 'Active' : 'Inactive'}
              </div>
            )}
          </div>
          
          <div className={styles.actionButtons}>
            <button 
              className={`${styles.actionButton} ${styles.addToCartButton}`}
              onClick={handleAddToCart}
            >
              <span className={styles.buttonIcon}>🛒</span>
              Add to Cart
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