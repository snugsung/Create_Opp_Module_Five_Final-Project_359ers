package io.catalyte.training.sportsproducts.domains.cart;

import javax.persistence.criteria.CriteriaBuilder;

public class CartItemDTO {
    private Long id;
    private Long productId;
    private Integer quantity;

    public CartItemDTO() {}

    public CartItemDTO(Long id, Long productId, Integer quantity) {
        this.id = id;
        this.productId = productId;
        this.quantity = quantity;
    }

    public Long getId () {
        return id;
    }

    public Long getProductId() {
        return productId;
    }

    public Integer getQuantity() {
        return quantity;
    }

}
