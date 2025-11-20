import { useEffect, useState } from "react";
import { Grid, Typography, Box, Alert } from '@mui/material';
import ProductCard from "../product-card/ProductCard";
import * as Constants from "../../utils/constants";
import HttpHelper from "../../utils/HttpHelper";

const PopularProducts = () => {
  const [products, setProducts] = useState([]);
  const [apiError, setApiError] = useState(false);

  useEffect(() => {
    fetchPopularProducts();
  }, []);

  const fetchPopularProducts = async () => {
    try {
      const response = await HttpHelper('/products', 'GET');
      
      if (response.ok) {
        const allProducts = await response.json();
     
        const popularProducts = allProducts.slice(0, 4);
        setProducts(popularProducts);
      } else {
        throw new Error(Constants.API_ERROR);
      }
    } catch (error) {
      setApiError(true);
      console.error('Error fetching popular products:', error);
    }
  };

  if (apiError) {
    return (
      <Alert severity="error" sx={{ mb: 3 }}>
        {Constants.API_ERROR}
      </Alert>
    );
  }

  if (products.length === 0) {
    return null; 
  }

  return (
    <Box sx={{ mb: 6, p: 3 }}>
      <Typography 
        variant="h4" 
        component="h2" 
        gutterBottom 
        sx={{ 
          fontWeight: 'bold',
          textAlign: 'center',
          mb: 4
        }}
      >
        Popular Products
      </Typography>
      <Grid container spacing={3} justifyContent="center">
        {products.map((product) => (
          <Grid item key={product.id} xs={12} sm={6} md={3}>
            <ProductCard product={product} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default PopularProducts;