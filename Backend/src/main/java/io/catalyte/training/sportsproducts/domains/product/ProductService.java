package io.catalyte.training.sportsproducts.domains.product;

import java.util.List;
import java.util.Map;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

/**
 * This interface provides an abstraction layer for the Products Service
 */
public interface ProductService {

  List<Product> getProducts(Product product);

  Product getProductById(Long id);

  Product createProduct(Product product);

  Page<Product> getProducts(Product product, Pageable pageable);

  Product getRecommendation(Map<String, String> answers);
}
