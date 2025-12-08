package io.catalyte.training.sportsproducts.domains.cart;

import io.catalyte.training.sportsproducts.domains.product.Product;

public class CartItemMapper {
    public static CartItemDTO toDTO(CartItem item, Product product) {
        String name = null;
        String image = null;

        if (product != null) {
            name = product.getName();
            image = product.getImage();
        }
        return new CartItemDTO(
                item.getId(),
                item.getProductId(),
                item.getQuantity(),
                name,
                image
        );
    }
}
