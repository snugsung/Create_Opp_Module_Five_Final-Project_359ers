package io.catalyte.training.sportsproducts.domains.cart;

import java.util.List;

public interface CartService {

    List<CartItemDTO> getCurrentUserCart ();

    CartItemDTO addItem(AddCartItem request);

    CartItemDTO updateItem(Long cartItemId, UpdateCartItem request);

    void deleteItem(Long cartItemId);
}
