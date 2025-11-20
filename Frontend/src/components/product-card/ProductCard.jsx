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
/**
 * @name ProductCard
 * @description displays single product card component
 * @param {*} props product
 * @return component
 */
const ProductCard = ({ product, showPrice = true }) => {
  const dispatch = useCartDispatch();

  const onAdd = () => {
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

  return (
    // <ThemeProvider theme={theme}>
    <Card style={{ height: "100%" }}>
      <CardHeader
        avatar={
          <Avatar aria-label="demographics">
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
        style={{ objectFit: "cover", height: "200px", width: "100%" }}
        height="200"
        image={product.image || Constants.PLACEHOLDER_IMAGE}
        title={product.category}
      />

      <CardContent>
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
      <CardActions disableSpacing>
        <Link
          variant="body2"
          color="primary"
          href="#"
          onClick={(e) => e.preventDefault()}
        >
          View
        </Link>
        <IconButton aria-label="add to favorites">
          <FavoriteIcon />
        </IconButton>
        <IconButton aria-label="share">
          <ShareIcon />
        </IconButton>
        <IconButton aria-label="add to shopping cart" onClick={onAdd}>
          <AddShoppingCartIcon />
        </IconButton>
      </CardActions>
    </Card>
  );
};

export default ProductCard;
