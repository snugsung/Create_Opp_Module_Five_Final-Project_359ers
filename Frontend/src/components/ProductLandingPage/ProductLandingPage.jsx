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
    
    return `Discover the ultimate performance with our ${product.name}. Designed specifically for
    ${product.department?.toLowerCase()} athletes who demand excellence, this premium ${product.category?.toLowerCase()} 
    gear combines innovative technology with superior craftsmanship. The ${product.type?.toLowerCase()} features advanced 
    materials that provide exceptional durability, flexibility, and comfort for all your activities. Whether you're training 
    for competition or enjoying recreational sports, this product delivers outstanding performance and style. Engineered with 
    precision and tested for reliability, it's the perfect choice for athletes at every level who want to elevate their game.`;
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

}