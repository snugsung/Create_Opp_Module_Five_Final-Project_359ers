package io.catalyte.training.sportsproducts.domains.cart;

import javax.persistence.criteria.CriteriaBuilder;

public class CartItemDTO {
    private Long id;
    private Long productId;
    private Integer quantity;
    private String name;
    private String image;


    public CartItemDTO() {}

    public CartItemDTO(Long id, Long productId, Integer quantity, String name, String image) {
        this.id = id;
        this.productId = productId;
        this.quantity = quantity;
        this.name = name;
        this.image= image;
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

    public String getName() {
        return name;
    }

    public String getImage() {
        return image;
    }
}
