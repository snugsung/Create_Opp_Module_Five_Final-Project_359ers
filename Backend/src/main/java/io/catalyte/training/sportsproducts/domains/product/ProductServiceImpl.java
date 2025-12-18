package io.catalyte.training.sportsproducts.domains.product;

import io.catalyte.training.sportsproducts.exceptions.ResourceNotFound;
import io.catalyte.training.sportsproducts.exceptions.ServerError;
import java.util.List;
import java.util.Map;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataAccessException;
import org.springframework.data.domain.Example;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

/**
 * This class provides the implementation for the ProductService interface.
 */
@Service
public class ProductServiceImpl implements ProductService {

  private final Logger logger = LogManager.getLogger(ProductServiceImpl.class);

  ProductRepository productRepository;

  @Autowired
  public ProductServiceImpl(ProductRepository productRepository) {
    this.productRepository = productRepository;
  }

  /**
   * Retrieves all products from the database, optionally making use of an example if it is passed.
   *
   * @param product - an example product to use for querying
   * @return - a list of products matching the example, or all products if no example was passed
   */
  @Override
  public List<Product> getProducts(Product product) {
    try {
      return productRepository.findAll(Example.of(product));
    } catch (DataAccessException e) {
      logger.error(e.getMessage());
      throw new ServerError(e.getMessage());
    }
  }

  /**
   * Retrieves a page of products, using the example for filtering.
   *
   * @param product  example product for filtering
   * @param pageable page information (page number, size, sort)
   * @return a Page of products
   */
  @Override
  public Page<Product> getProducts(Product product, Pageable pageable) {
    try {
      return productRepository.findAll(Example.of(product), pageable);
    } catch (DataAccessException e) {
      logger.error(e.getMessage());
      throw new ServerError(e.getMessage());
    }
  }

  /**
   * Selects a recommended product based on user answers from Gift Guide Quiz
   * filters by department,category, type,a nd budget
   * @param answers A Map containing quiz selections
   * @return The recommended Product object
   */
  @Override
  public Product getRecommendation(Map<String, String> answers) {
    String category = answers.get("category");
    String budget = answers.get("budget");
    String department = answers.get("department");
    String type = answers.get("type");

    List<Product> allProducts = productRepository.findAll();

    Long recommendedId = allProducts.stream()
            .filter(p -> p.getCategory().equalsIgnoreCase(category))
            .filter(p-> p.getDepartment().equalsIgnoreCase(department))
            .filter(p-> type == null || type.isEmpty() || p.getType().equalsIgnoreCase(type))
            .filter(p -> {
              double price = p.getPrice().doubleValue();

              switch (budget.toLowerCase()) {
                case "low":
                  return price < 25.00;
                case "medium":
                  return price >= 25.00 && price < 50.00;
                case "high":
                  return price >= 50.00 && price < 100.00;
                case "premium":
                  return price >= 100.00;
                default:
                  return true;
              }
            })
            .map(Product::getId)
            .findAny()
            .orElse(null);

    if (recommendedId == null) {
        recommendedId = allProducts.stream()
                .filter(p -> p.getCategory().equalsIgnoreCase(category))
                .filter(p-> p.getDepartment().equalsIgnoreCase(answers.get("department")))
                .map(Product::getId)
                .findFirst()
                .orElse(allProducts.isEmpty() ? null : allProducts.get(0).getId());
    }
    return getProductById(recommendedId);
  }

  @Override
  public Product getProductById(Long id) {
    Product product;

    try {
      product = productRepository.findById(id).orElse(null);
    } catch (DataAccessException e) {
      logger.error(e.getMessage());
      throw new ServerError(e.getMessage());
    }

    if (product != null) {
      return product;
    } else {
      logger.info("Get by id failed, it does not exist in the database: " + id);
      throw new ResourceNotFound("Get by id failed, it does not exist in the database: " + id);
    }
  }

  @Override
  public Product createProduct(Product product) {
    try {
      return productRepository.save(product);
    } catch (DataAccessException e) {
      logger.error(e.getMessage());
      throw new ServerError(e.getMessage());
    }
  }
}
