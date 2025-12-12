package io.catalyte.training.sportsproducts.domains.cart;

import io.catalyte.training.sportsproducts.domains.product.Product;
import java.math.BigDecimal;

public class CartItemMapper {
    public static CartItemDTO toDTO(CartItem item, Product product) {
        String name = null;
        String image = null;
        BigDecimal price = null;

        if (product != null) {
            name = product.getName();
            image = product.getImage();
            price = product.getPrice();
        }

        return new CartItemDTO(
            item.getId(),
            item.getProductId(),
            item.getQuantity(),
            name,
            image,
            price
        );
    }
}
