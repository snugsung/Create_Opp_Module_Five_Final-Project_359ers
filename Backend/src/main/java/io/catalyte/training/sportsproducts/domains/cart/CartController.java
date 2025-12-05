package io.catalyte.training.sportsproducts.domains.cart;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cart")
public class CartController {

    private final CartService cartService;

    public CartController(CartService cartService) {
        this.cartService = cartService;
    }

    @GetMapping
    public ResponseEntity<List<CartItemDTO>> getCart () {
        List<CartItemDTO> cart = cartService.getCurrentUserCart();
        return ResponseEntity.ok(cart);
    }

    @PostMapping("/items")
    public ResponseEntity<CartItemDTO> addItem(@RequestBody AddCartItem request) {
        CartItemDTO added = cartService.addItem(request);
        return ResponseEntity.ok(added);
    }

    @PatchMapping("/items/{id}")
    public ResponseEntity<CartItemDTO> updateItem(@PathVariable Long id, @RequestBody UpdateCartItem request) {
        CartItemDTO updated = cartService.updateItem(id, request);
        if (updated == null) {
            return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        }
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/items/{id}")
    public ResponseEntity<Void> deleteItem(@PathVariable Long id) {
        cartService.deleteItem(id);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
}
