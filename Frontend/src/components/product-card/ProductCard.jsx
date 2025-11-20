<<<<<<< HEAD
import { useState } from "react";
import Card from "@mui/material/Card";
import CardHeader from "@mui/material/CardHeader";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import Avatar from "@mui/material/Avatar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import FavoriteIcon from "@mui/icons-material/Favorite";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import ShareIcon from "@mui/icons-material/Share";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import * as Constants from "../../utils/constants";
import { useCartDispatch } from "../checkout-page/CartContext";
import { Link } from "react-router-dom";
import ProductModal from "../product-modal/ProductModal";
import "./ProductCard.css";
=======
import { useState } from 'react';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Avatar from '@mui/material/Avatar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import FavoriteIcon from '@mui/icons-material/Favorite';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import ShareIcon from '@mui/icons-material/Share';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import Button from '@mui/material/Button';
import * as Constants from '../../utils/constants';
import { useCartDispatch } from '../checkout-page/CartContext';
import ProductModal from '../product-modal/ProductModal';
>>>>>>> origin/52_product_modal

/**
 * @name ProductCard
 * @description displays single product card component
 * @param {*} props product
 * @return component
 */
<<<<<<< HEAD
const ProductCard = ({ product, showPrice = true }) => {
=======
const ProductCard = ({ product }) => {
>>>>>>> origin/52_product_modal
  const dispatch = useCartDispatch();
  const [showModal, setShowModal] = useState(false);

  const onAdd = () => {
<<<<<<< HEAD
    dispatch({
      type: "add",
      product: {
        id: product.id,
        title: product.name,
        price: product.price,
        description: product.description,
        quantity: 1,
      },
    });
  };

  const handleView = (event) => {
    if (event) {
      event.preventDefault();
    }
=======
    dispatch(
      {
        type: 'add',
        product: {
          id: product.id,
          title: product.name,
          price: product.price,
          description: product.description,
          quantity: 1
        }
      }
    );
  };

  const handleView = () => {
>>>>>>> origin/52_product_modal
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
  };

  return (
    <>
      <Card style={{ height: "100%", display: "flex", flexDirection: "column" }}>
        <CardHeader
          avatar={
            <Avatar aria-label="departments">
              {product.department.charAt(0)}
            </Avatar>
          }
          action={
            <IconButton aria-label="settings">
              <MoreVertIcon />
            </IconButton>
          }
          title={product.name}
          subheader={`${product.department} ${product.category} ${product.type}`}
        />

        <CardMedia
          component="img"
          src={product.image || Constants.PLACEHOLDER_IMAGE}
          alt={product.category}
          className="product-card-img"
        />

        <CardContent style={{ flexGrow: 1 }}>
          <Typography variant="body2" color="textSecondary" component="p">
            {product.description}
          </Typography>
          <br />
          {showPrice && (
            <Typography variant="body2" color="textSecondary" component="p">
              Price: ${product.price}
            </Typography>
          )}
        </CardContent>

        <CardActions className="new-products-footer" disableSpacing>
          {/* View link opens modal */}
          <Link to="#" className="view-link" onClick={handleView}>
            View
          </Link>

          <IconButton aria-label="add to favorites" className="favorite-icon">
            <FavoriteIcon />
          </IconButton>
          <IconButton aria-label="share" className="share-icon">
            <ShareIcon />
          </IconButton>
          <IconButton
            aria-label="add to shopping cart"
            className="cart-icon"
            onClick={onAdd}
          >
            <AddShoppingCartIcon />
          </IconButton>
        </CardActions>
      </Card>

      {showModal && (
        <ProductModal product={product} onClose={handleCloseModal} />
      )}
    </>
  );
};

export default ProductCard;
