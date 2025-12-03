package io.catalyte.training.sportsproducts.domains.cart;

public class CartItemMapper {
    public static CartItemDTO toDTO(CartItem item) {
        return new CartItemDTO(
                item.getId(),
                item.getProductId(),
                item.getQuantity()
        );
    }
}
