import { useEffect, useState } from "react";
import { useCartDispatch } from "../checkout-page/CartContext";
import * as Constants from "../../utils/constants";
import styles from "./ProductLandingPage.module.css";

const ProductLandingPage = ({ product, onClose }) => {
  const dispatch = useCartDispatch();
  const [selectedColor, setSelectedColor] = useState(product?.primaryColorCode || '#000000');
  const [isFavorite, setIsFavorite] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  
  const imageSrc = product?.image || Constants.PLACEHOLDER_IMAGE;
    const longDescription = `Discover the ultimate performance with our
    ${product?.name}. Designed specifically for
    ${product?.department?.toLowerCase()} athletes who demand excellence, this premium 
    ${product?.category?.toLowerCase()} gear combines innovative technology with superior craftsmanship.
    The ${product?.type?.toLowerCase()} features advanced materials that provide exceptional durability, 
    flexibility, and comfort for all your activities. Whether you're training for competition or enjoying 
    recreational sports, this product delivers outstanding performance and style. Engineered with precision
    and tested for reliability, it's the perfect choice for athletes at every level who want to elevate their 
    game.`;

      const price = product?.price || 79.99;

  const colorOptions = [
    { 
      code: product?.primaryColorCode || '#000000', 
      name: getColorLabel(product?.primaryColorCode || '#000000'),
      label: "Primary"
    },
    { 
      code: product?.secondaryColorCode || '#ffffff', 
      name: getColorLabel(product?.secondaryColorCode || '#ffffff'),
      label: "Secondary"
    }
  ].filter(color => color.code);

    useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);
}