package io.catalyte.training.sportsproducts.domains.cart;

import io.catalyte.training.sportsproducts.domains.user.User;
import io.catalyte.training.sportsproducts.domains.user.UserService;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class CartServiceImpl implements CartService {

    private final CartItemRepository cartItemRepository;
    private final UserService userService;

    public CartServiceImpl(CartItemRepository cartItemRepository, UserService userService) {
        this.cartItemRepository = cartItemRepository;
        this.userService = userService;
    }

    @Override
    public List<CartItemDTO> getCurrentUserCart() {
        User user = getCurrentUser();
        return cartItemRepository.findByUser(user)
                .stream()
                .map(CartItemMapper::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    public CartItemDTO addItem(AddCartItem request) {
        User user = getCurrentUser();

        if (request.getProductId() == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "productId id required");
        }

        int qtyToAdd = (request.getQuantity() == null || request.getQuantity() <= 0)
                ? 1
                : request.getQuantity();

        CartItem existing = cartItemRepository
                .findByUserAndProductId(user, request.getProductId())
                .orElse(null);

        if (existing != null) {
            existing.setQuantity(existing.getQuantity() + qtyToAdd);
            CartItem saved = cartItemRepository.save(existing);
            return CartItemMapper.toDTO(saved);
        }

        CartItem newItem = new CartItem(user, request.getProductId(), qtyToAdd);
        CartItem saved = cartItemRepository.save(newItem);
        return CartItemMapper.toDTO(saved);
    }

    @Override
    public CartItemDTO updateItem(Long CartItemId, UpdateCartItem request) {
        User user = getCurrentUser();

        CartItem item = cartItemRepository.findById(CartItemId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Cart item not found"));

        if (!item.getUser().getId().equals(user.getId())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Cannot modify another user's cart");
        }

        if (request.getQuantity() == null || request.getQuantity() <= 0) {
            cartItemRepository.delete(item);
            return null;
        }

        item.setQuantity(request.getQuantity());
        CartItem saved = cartItemRepository.save(item);
        return CartItemMapper.toDTO(saved);
    }

    @Override
    public void deleteItem(Long cartItemId) {
        User user = getCurrentUser();

        CartItem item = cartItemRepository.findById(cartItemId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Cart item not found"));

        if (!item.getUser().getId().equals(user.getId())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Cannot delete another user's cart item");
        }

        cartItemRepository.delete(item);
    }

    private User getCurrentUser() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || !auth.isAuthenticated()) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Not authenticated");
        }
        String email = auth.getName();

        User user = userService.findByEmail(email);
        if (user == null) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "User not found");
        }
        return user;
    }
}
