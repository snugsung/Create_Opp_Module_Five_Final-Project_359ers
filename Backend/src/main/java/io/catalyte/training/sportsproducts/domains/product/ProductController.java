package io.catalyte.training.sportsproducts.domains.product;

import static io.catalyte.training.sportsproducts.constants.Paths.PRODUCTS_PATH;

import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * The ProductController exposes endpoints for product related actions.
 */

@RestController
@RequestMapping(value = PRODUCTS_PATH)
@CrossOrigin(origins = "http//localhost:5173", allowedHeaders = "*", methods = {RequestMethod.GET, RequestMethod.POST, RequestMethod.OPTIONS})
public class ProductController {

  Logger logger = LogManager.getLogger(ProductController.class);

  @Autowired
  private ProductService productService;

  @GetMapping
  public ResponseEntity<List<Product>> getProducts(Product product) {
    logger.info("Request received for getProducts");

    return new ResponseEntity<>(productService.getProducts(product), HttpStatus.OK);
  }

  @GetMapping("/paged")
  public ResponseEntity<Page<Product>> getProductsPaged(
      Product product,
      @RequestParam(defaultValue = "0") int page,
      @RequestParam(defaultValue = "20") int size
  ) {
    logger.info("Request received for getProductsPaged: page=" + page + ", size=" + size);
    Pageable pageable = PageRequest.of(page, size);
    Page<Product> products = productService.getProducts(product, pageable);

    return new ResponseEntity<>(products, HttpStatus.OK);
  }

  @GetMapping(value = "/{id}/")
  @ResponseStatus(value = HttpStatus.OK)
  public ResponseEntity<Product> getProductById(@PathVariable Long id) {
    logger.info("Request received for getProductsById: " + id);

    return new ResponseEntity<>(productService.getProductById(id), HttpStatus.OK);
  }

  @PostMapping
  public ResponseEntity<Product> createProduct(@RequestBody Product product) {
    Product savedProduct = productService.createProduct(product);
    logger.info("Request received for createProduct: " + product);

    return new ResponseEntity<>(savedProduct, HttpStatus.CREATED);
  }

  @PostMapping("/recommendation")
  @CrossOrigin(origins = "http://localhost:5173", allowedHeaders = "*", methods = {RequestMethod.POST, RequestMethod.GET})
  public ResponseEntity<Product> getRecommendation(@RequestBody java.util.Map<String, String> answers) {
    logger.info("Quiz recommendation request received: " + answers);

    Product recommendedProduct = productService.getRecommendation(answers);
    return new ResponseEntity<>(recommendedProduct, HttpStatus.OK);
  }
}
